// Demonstration-only admin credentials, shown on the login page by design. Not real security.
export const DEMO_ADMIN = {
  email: "admin@globalsocialfoundation.com",
  password: "GlobalSocial@$4994",
} as const;

export function checkDemoCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
}

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (input.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(input.email.trim())) errors.email = "Please enter a valid email address.";
  const digits = input.phone.replace(/[\s()+-]/g, "");
  if (!/^\d{7,15}$/.test(digits)) errors.phone = "Please enter a valid phone number (7 to 15 digits).";
  if (input.subject.trim().length < 3) errors.subject = "Please add a subject.";
  if (input.message.trim().length < 10)
    errors.message = "Please write a message of at least 10 characters.";
  return errors;
}
