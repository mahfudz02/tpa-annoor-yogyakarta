export type UserRole = 'super_admin' | 'secretary' | 'treasurer' | 'teacher' | 'guardian';

export type PaymentMethod = 'cash' | 'transfer';
export type RegistrationStatus = 'draft' | 'submitted' | 'awaiting_payment' | 'payment_review' | 'accepted' | 'rejected';

export interface RegistrationDraft {
  guardianName: string;
  guardianPhone: string;
  guardianAddress: string;
  studentName: string;
  birthDate: string;
  gender: 'L' | 'P' | '';
  currentEducation: 'TK' | 'SD' | 'SMP' | 'SMA' | 'Lainnya' | '';
  selectedFee: 20000 | 30000;
  paymentMethod: PaymentMethod;
  transferProofName?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
