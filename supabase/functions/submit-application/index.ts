
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;

  const result = value.trim();
  if (!result || result.length > maxLength) return null;

  return result;
}

function validDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const date = new Date(`${value}T00:00:00Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return null;
  }

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  if (value > today) return null;

  return value;
}

export default {
  fetch: withSupabase(
    { auth: "publishable" },
    async (req, ctx) => {
      try {
        if (req.method !== "POST") {
          return json({ error: "Metode tidak diizinkan." }, 405);
        }

        const contentType = req.headers.get("content-type") || "";

        if (!contentType.includes("application/json")) {
          return json({ error: "Format permintaan harus JSON." }, 415);
        }

        const contentLength = Number(
          req.headers.get("content-length") || "0",
        );

        if (contentLength > 16000) {
          return json({ error: "Ukuran data terlalu besar." }, 413);
        }

        let body: Record<string, unknown>;

        try {
          body = await req.json();
        } catch {
          return json({ error: "Data JSON tidak valid." }, 400);
        }

        if (
          !body ||
          typeof body !== "object" ||
          Array.isArray(body)
        ) {
          return json({ error: "Data pendaftaran tidak valid." }, 400);
        }

        const studentName = cleanText(body.student_name, 120);
        const guardianName = cleanText(body.guardian_name, 120);
        const guardianPhone = cleanText(body.guardian_phone, 25);

        if (!studentName || !guardianName || !guardianPhone) {
          return json({
            error: "Nama santri, nama wali, dan nomor telepon wajib diisi.",
          }, 400);
        }

        if (!/^[0-9+().\-\s]{8,25}$/.test(guardianPhone)) {
          return json({
            error: "Format nomor telepon wali tidak valid.",
          }, 400);
        }

        const gender = body.gender === undefined || body.gender === null ||
            body.gender === ""
          ? null
          : body.gender;

        if (
          gender !== null &&
          gender !== "laki_laki" &&
          gender !== "perempuan"
        ) {
          return json({ error: "Pilihan jenis kelamin tidak valid." }, 400);
        }

        const birthPlace = body.birth_place === undefined ||
            body.birth_place === null ||
            body.birth_place === ""
          ? null
          : cleanText(body.birth_place, 100);

        const address = body.address === undefined ||
            body.address === null ||
            body.address === ""
          ? null
          : cleanText(body.address, 1000);

        const birthDate = body.birth_date === undefined ||
            body.birth_date === null ||
            body.birth_date === ""
          ? null
          : validDate(body.birth_date);

        const guardianEmail = body.guardian_email === undefined ||
            body.guardian_email === null ||
            body.guardian_email === ""
          ? null
          : cleanText(body.guardian_email, 254);

        if (
          (body.birth_place && !birthPlace) ||
          (body.address && !address) ||
          (body.birth_date && !birthDate) ||
          (body.guardian_email && !guardianEmail)
        ) {
          return json({
            error: "Ada data tambahan yang tidak valid atau terlalu panjang.",
          }, 400);
        }

        if (
          guardianEmail &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guardianEmail)
        ) {
          return json({ error: "Format email wali tidak valid." }, 400);
        }

        const today = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Jakarta",
        }).format(new Date());

        // Periksa periode PSB aktif.
        const { data: periods, error: periodError } =
          await ctx.supabaseAdmin
            .from("admission_periods")
            .select("id, name, start_date, end_date")
            .eq("is_active", true)
            .lte("start_date", today);

        if (periodError) {
          console.error("Period lookup failed:", periodError.message);
          return json({ error: "Gagal memeriksa periode pendaftaran." }, 500);
        }

        const activePeriods = (periods || []).filter((period) =>
          period.end_date === null || period.end_date >= today
        );

        if (activePeriods.length === 0) {
          return json({
            error: "Pendaftaran santri sedang tidak dibuka.",
          }, 403);
        }

        if (activePeriods.length > 1) {
          return json({
            error: "Terdapat lebih dari satu periode PSB aktif. Hubungi pengelola.",
          }, 409);
        }

        const period = activePeriods[0];

        // Buat nomor pendaftaran unik.
const academicYear = period.name.match(/(\d{4})\/(\d{4})/);

if (!academicYear) {
  return json({
    error: "Format tahun ajaran periode PSB tidak valid.",
  }, 500);
}

const yearStart = academicYear[1];
const yearEnd = academicYear[2];

for (let attempt = 0; attempt < 3; attempt++) {

        for (let attempt = 0; attempt < 3; attempt++) {
          const randomCode = crypto.randomUUID()
            .replaceAll("-", "")
            .slice(0, 10)
            .toUpperCase();

          const registrationNumber =
            `PSB-${yearStart}-${yearEnd}-${randomCode}`;

          const { data, error } = await ctx.supabaseAdmin
            .from("admission_applications")
            .insert({
              admission_period_id: period.id,
              student_name: studentName,
              gender,
              birth_place: birthPlace,
              birth_date: birthDate,
              address,
              guardian_name: guardianName,
              guardian_phone: guardianPhone,
              guardian_email: guardianEmail,
              registration_number: registrationNumber,
              status: "submitted",
            })
            .select("id, registration_number, status")
            .single();

          if (!error && data) {
            return json({
              success: true,
              message: "Pendaftaran santri berhasil diterima.",
              application: data,
            }, 201);
          }

          if (error?.code === "23505") {
            continue;
          }

          console.error("Application insert failed:", error?.message);

          return json({
            error: "Pendaftaran belum berhasil disimpan. Silakan coba kembali.",
          }, 500);
        }

        return json({
          error: "Gagal membuat nomor pendaftaran. Silakan coba kembali.",
        }, 500);
      } catch (error) {
        console.error("Unexpected PSB error:", error);

        return json({
          error: "Terjadi kesalahan pada server.",
        }, 500);
      }
    },
  ),
};
