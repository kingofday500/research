export default function (userAgent?: string) {
  if (!userAgent) return true;
  return /mobile|android|iphone|ipad|ipod/i.test(userAgent);
}
