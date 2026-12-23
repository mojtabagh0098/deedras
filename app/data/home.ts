// دادهٔ آزمایشی: بعداً با پاسخ API جایگزین شود
export interface Place { id: string; name: string; category: string; area: string; rating: number; count: number; price: number; open: boolean; image: string; x: number; y: number }
export interface User { id: string; name: string; bio: string; avatar: string; verified: boolean }
export interface Experience { id: string; userId: string; placeId: string; rating: number; hoursAgo: number; text: string; images: string[]; topics: string[]; useful: number; reply?: string; comments: { name: string; text: string }[] }

export const areas = ['ولیعصر', 'زعفرانیه', 'سعادت‌آباد']
export const topics = ['فضای کار', 'قهوه تخصصی', 'دنج', 'قرار کاری', 'فضای باز', 'وای‌فای']
const P = (id: string, name: string, category: string, area: string, rating: number, count: number, price: number, open: boolean, img: string, x: number, y: number): Place => ({ id, name, category, area, rating, count, price, open, image: `/img/biz/${img}`, x, y })
export const places: Place[] = [
  P('venus', 'کافه رستوران ونوس', 'کافه و رستوران', 'ولیعصر', 4.8, 212, 350, true, '4.webp', 30, 35),
  P('viona', 'کافه ویونا', 'کافه', 'زعفرانیه', 4.5, 96, 420, true, '1.webp', 60, 25),
  P('divan', 'رستوران دیوان', 'رستوران', 'سعادت‌آباد', 4.6, 180, 900, false, '2.webp', 45, 65),
  P('bookland', 'کتابفروشی بوک‌لند', 'کتابفروشی', 'ولیعصر', 4.6, 120, 200, true, '3.webp', 70, 50),
  P('museum', 'موزه هنرهای معاصر', 'موزه', 'ولیعصر', 4.8, 245, 100, false, 'coffe-2.webp', 20, 60),
  P('shandiz', 'باغ کافه شاندیز', 'کافه', 'سعادت‌آباد', 4.3, 74, 500, true, '123.jpg', 75, 72),
]
const U = (id: string, name: string, bio: string, img: string, verified = false): User => ({ id, name, bio, avatar: `/img/avatar/${img}.png`, verified })
export const users: User[] = [
  U('sara_ahmadi', 'سارا احمدی', 'راهنمای محلی سطح ۵', 'ionibowcher', true),
  U('negar.rz', 'نگار رضایی', '۴۲ تجربه · کافه‌های کاری', 'asiyajavayant'),
  U('ali_r', 'علی رضایی', 'منتقد غذا', 'xuxuefeng'),
  U('amir_kz', 'امیر کاظمی', '۲۷ تجربه · صبحانه', 'onyamalimba', true),
  U('mina.s', 'مینا صادقی', 'کتاب و موزه', 'amyelsner'),
]
const X = (id: string, userId: string, placeId: string, rating: number, hoursAgo: number, useful: number, tags: string[], text: string, images: string[] = [], reply?: string): Experience => ({ id, userId, placeId, rating, hoursAgo, useful, topics: tags, text, images, reply, comments: [] })
export const experiences: Experience[] = [
  X('e1', 'sara_ahmadi', 'venus', 3, 2, 243, ['دنج', 'قهوه تخصصی'], 'برای صبحانه رفتم ونوس. فضا دنج بود و برخورد پرسنل محترمانه، ولی سرویس کمی کند بود. پنکیک‌ها را پیشنهاد می‌کنم.', ['/img/biz/review-image.png', '/img/biz/coffe.webp'], 'سارا عزیز، ممنون از بازخوردتان. زمان سرویس صبح را پیگیری می‌کنیم.'),
  X('e2', 'negar.rz', 'viona', 5, 5, 24, ['فضای کار', 'وای‌فای'], 'فضای آرام و نورگیر، اینترنت پایدار و پریز کافی. برای کار با لپ‌تاپ عالی است.', ['/img/biz/coffe-2.webp']),
  X('e3', 'ali_r', 'divan', 4, 9, 61, ['قرار کاری'], 'معماری داخلی خوب و منوی حرفه‌ای. کباب بره را امتحان کنید.', ['/img/biz/2.webp']),
  X('e4', 'amir_kz', 'shandiz', 4, 28, 12, ['فضای باز'], 'حیاط سرسبزی دارد و عصرها خنک است. آخر هفته شلوغ می‌شود.', ['/img/biz/123.jpg']),
  X('e5', 'mina.s', 'bookland', 5, 50, 38, ['دنج'], 'گوشهٔ مطالعهٔ ساکتی دارد و فروشنده‌ها کتاب خوب معرفی می‌کنند.'),
]
