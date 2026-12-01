/** "ayse.kaya@example.com" → "a***@example.com" */
export function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "***";
  return `${user[0]}***@${domain}`;
}

/** "0 (532) 123 45 67" → "*********67" (yalnızca son iki rakam görünür) */
export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return "***";
  return `${"*".repeat(digits.length - 2)}${digits.slice(-2)}`;
}
