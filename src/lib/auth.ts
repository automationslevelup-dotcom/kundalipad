/** HTTP Basic check. Fails closed when no strong password is configured. Edge-safe. */
export function isAdmin(header: string | null): boolean {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length < 12 || !header?.startsWith("Basic ")) return false;
  const expected = btoa(String.fromCharCode(...new TextEncoder().encode(`${process.env.ADMIN_USER || "admin"}:${password}`)));
  return safeEqual(header.slice(6), expected);
}

export function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) diff |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return diff === 0;
}
