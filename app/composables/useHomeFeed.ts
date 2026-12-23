import { places, users, experiences } from '~/data/home'
export const fa = (n: number) => n.toLocaleString('fa-IR')
export const defaultFilters = () => ({ sort: 'relevant', maxPrice: 1000, openOnly: false, topic: '' })

export function useHomeFeed() {
  const tab = useState('home-tab', () => 'foryou')
  const area = useState('home-area', () => 'ولیعصر')
  const filters = useState('home-filters', defaultFilters)
  // رابطهٔ بیننده با دیگران و تعاملاتش، جدا از محتوا
  const relations = useState('home-relations', () => ({ following: ['negar.rz', 'mina.s'], notify: [] as string[], blocked: [] as string[] }))
  const mine = useState('home-mine', () => ({ useful: [] as string[], marked: [] as string[], savedPlaces: [] as string[] }))
  const comments = useState('home-comments', () => ({}) as Record<string, string[]>)
  const toggle = (list: string[], id: string) => { const i = list.indexOf(id); i < 0 ? list.push(id) : list.splice(i, 1); return i < 0 }

  const place = (id: string) => places.find(p => p.id === id)!
  const user = (id: string) => users.find(u => u.id === id)!
  const passes = (id: string) => { const p = place(id); return p.price <= filters.value.maxPrice && (!filters.value.openOnly || p.open) }

  const feed = computed(() => {
    const f = filters.value, r = relations.value
    const list = experiences.filter(e => !r.blocked.includes(e.userId) && passes(e.placeId) && (!f.topic || e.topics.includes(f.topic))
      && (tab.value !== 'following' || r.following.includes(e.userId)) && (tab.value !== 'near' || place(e.placeId).area === area.value))
    // «مرتبط»: محلهٔ انتخابی و افراد دنبال‌شده جلوتر، بعد تازگی
    const score = (e: typeof list[number]) => (place(e.placeId).area === area.value ? 24 : 0) + (r.following.includes(e.userId) ? 12 : 0) - e.hoursAgo
    const by = { relevant: score, new: (e: typeof list[number]) => -e.hoursAgo, popular: (e: typeof list[number]) => e.useful, rating: (e: typeof list[number]) => place(e.placeId).rating }[f.sort]!
    return [...list].sort((a, b) => by(b) - by(a))
  })
  const nearby = computed(() => places.filter(p => p.area === area.value && passes(p.id) && p.id !== feed.value[0]?.placeId).slice(0, 4))
  const highlights = computed(() => places.filter(p => passes(p.id) && !nearby.value.includes(p) && p.id !== feed.value[0]?.placeId).sort((a, b) => b.rating - a.rating).slice(0, 3))
  const suggested = computed(() => users.filter(u => !relations.value.following.includes(u.id) && !relations.value.blocked.includes(u.id)).slice(0, 3))
  return { tab, area, filters, relations, mine, comments, toggle, place, user, feed, nearby, highlights, suggested }
}
