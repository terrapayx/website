// Consumer brand pages live under /shop/ (e.g. /shop/halfpine/, M-1). They are pin landing pages,
// so the Terra Pay X platform header is not shown there; the Footer (seller identity and the
// Terms and Privacy links) stays. Pure, so it is tested without a DOM (vitest runs in node).
export function isShopPath(pathname: string | null | undefined): boolean {
  return typeof pathname === 'string' && pathname.startsWith('/shop/');
}
