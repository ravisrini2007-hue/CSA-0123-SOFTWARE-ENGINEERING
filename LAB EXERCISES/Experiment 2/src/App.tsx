import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  logo: 'M5 8h14l1.4 12H3.6L5 8Z M9 9V6a3 3 0 0 1 6 0v3 M9 14c1.6 2 4.4 2 6 0',
  search: 'm21 21-4.3-4.3 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  heart: 'M20.8 8.6c0 4.1-8.8 9.8-8.8 9.8s-8.8-5.7-8.8-9.8a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z',
  cart: 'M3 4h2l2.5 11H18l3-8H6 M9 20h.01 M17 20h.01',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4.5 21v-2a4 4 0 0 1 4-4h7a4 4 0 0 1 4 4v2',
  home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3Z',
  grid: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  headphones: 'M4 13v-2a8 8 0 0 1 16 0v2 M4 12h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2v-4Z M20 12h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2v-4Z',
  shirt: 'm8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 0 1-8 0Z',
  shoe: 'M3 13c2 0 3-4 4-6l4 2 2 4 6 2c1.6.5 2 1.5 2 3v1H3z M3 16h4 M11 11l-2 1 M13 13l-2 1',
  bag: 'M5 8h14l1.5 12h-17z M9 9V6a3 3 0 1 1 6 0v3',
  appliance: 'M5 3h14v18H5z M5 8h14 M8 5.5h.01 M11 5.5h.01 M16 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  beauty: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z M19 14v6 M16 17h6 M5 15v5 M2.5 17.5h5',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6-6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  star: 'm12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12 4 4L19 6',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  truck: 'M2 5h13v12H2z M15 9h4l3 4v4h-7 M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M20 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7.5 5l9 4',
  message: 'M4 4h16v12H9l-5 4z M8 8h8 M8 12h5',
  settings: 'M4 7h16 M4 17h16 M8 4v6 M16 14v6',
  card: 'M3 5h18v14H3z M3 10h18 M6 15h4',
  phone: 'M7 2h10v20H7z M10 18h4',
  cash: 'M2 6h20v12H2z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  tag: 'M3 4h9l9 9-8 8-10-9V4Z M7.5 8h.01',
  signout: 'M11 4H4v16h7 M9 12h12m-4-4 4 4-4 4',
} as const
type IconName = keyof typeof paths

function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

const categories = [
  { name: 'Electronics', icon: 'headphones', tint: 'bg-[#eee6ff] text-[#6735bd]' },
  { name: 'Fashion', icon: 'shirt', tint: 'bg-[#fbe8f1] text-[#a52664]' },
  { name: 'Shoes', icon: 'shoe', tint: 'bg-[#e7edff] text-[#3d57a9]' },
  { name: 'Accessories', icon: 'bag', tint: 'bg-[#fff0dc] text-[#935019]' },
  { name: 'Home Appliances', icon: 'appliance', tint: 'bg-[#def4ec] text-[#22735b]' },
  { name: 'Beauty', icon: 'beauty', tint: 'bg-[#f5e6ff] text-[#8338a3]' },
] as const satisfies ReadonlyArray<{name: string; icon: IconName; tint: string}>

type Product = { id: string; category: string; name: string; price: number; original: number; rating: string; options: string[]; optionLabel: string; description: string }
const products: Product[] = [
  { id: 'sneaker', category: 'Shoes', name: 'Urban Street Sneakers', price: 1999, original: 2999, rating: '4.8', optionLabel: 'Size (UK)', options: ['6', '7', '8', '9', '10'], description: 'An everyday sneaker with breathable mesh, a cushioned footbed and a chunky sole. The neutral finish is easy to pair with just about anything.' },
  { id: 'watch', category: 'Electronics', name: 'Pulse Active Smartwatch', price: 2999, original: 4999, rating: '4.7', optionLabel: 'Color', options: ['Graphite'], description: 'Keep daily movement and notifications in view with a bright round display and a comfortable, adjustable sport strap.' },
  { id: 'bag', category: 'Accessories', name: 'Everyday Mini Shoulder Bag', price: 1499, original: 1999, rating: '4.9', optionLabel: 'Color', options: ['Oat Milk'], description: 'A compact structured bag with an easy shoulder strap, a warm cream finish and subtle gold-tone hardware.' },
  { id: 'serum', category: 'Beauty', name: 'Glow Drop Face Serum', price: 699, original: 999, rating: '4.8', optionLabel: 'Size', options: ['30 ml'], description: 'A lightweight face serum with a silky, quick-absorbing texture. Apply a few drops before your daily moisturizer.' },
  { id: 'sweatshirt', category: 'Fashion', name: 'Soft Form Crewneck', price: 1299, original: 1799, rating: '4.6', optionLabel: 'Size', options: ['S', 'M', 'L', 'XL'], description: 'A relaxed sage crewneck with a soft brushed lining and ribbed cuffs, made for easy layering.' },
  { id: 'fryer', category: 'Home Appliances', name: 'Crisp Compact Air Fryer', price: 4499, original: 5999, rating: '4.7', optionLabel: 'Capacity', options: ['3.5 L'], description: 'A countertop air fryer with a compact footprint and an easy-clean basket for day-to-day meals.' },
  { id: 'headphones', category: 'Electronics', name: 'Aura Wireless Headphones', price: 2499, original: 4999, rating: '4.9', optionLabel: 'Color', options: ['Lilac'], description: 'Settle into your favorite playlists with cushioned ear cups, wireless listening and a soft lilac finish.' },
]

const campaigns = [
  { tag: 'THE BIG STYLE SALE', top: 'Big finds.', bottom: 'Bigger savings.', text: 'Up to 50% off the things you love.', call: 'Shop the sale', image: 'hero', color: '#200740', filter: 'Offers' },
  { tag: 'THE STYLE EDIT', top: 'Easy looks.', bottom: 'Every day.', text: 'Meet the pieces you’ll reach for on repeat.', call: 'Explore fashion', image: 'sweatshirt', color: '#173c35', filter: 'Fashion' },
  { tag: 'BEAUTY FAVORITES', top: 'Little luxuries.', bottom: 'Daily glow.', text: 'Make your everyday routine feel special.', call: 'Explore beauty', image: 'serum', color: '#3e225e', filter: 'Beauty' },
]

const tabs = [
  { screen: 'home', label: 'Home', icon: 'home' },
  { screen: 'categories', label: 'Categories', icon: 'grid' },
  { screen: 'wishlist', label: 'Wishlist', icon: 'heart' },
  { screen: 'cart', label: 'Cart', icon: 'cart' },
  { screen: 'profile', label: 'Profile', icon: 'user' },
] as const
type Screen = typeof tabs[number]['screen'] | 'listing' | 'detail' | 'checkout' | 'address' | 'confirmation' | 'feedback' | 'thanks' | 'login' | 'splash' | 'orders' | 'addresses' | 'settings'
type Line = { product: Product; quantity: number; option: string }
type Address = { id: number; name: string; street: string; city: string; state: string; postal: string }
type Order = { id: string; lines: Line[]; total: number; arrival: string; address: Address; method: string }
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`
const lineKey = ({ product, option }: Line) => `${product.id}-${option}`
const subtotal = (lines: Line[]) => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
const shipping = (value: number) => value >= 2999 || value === 0 ? 0 : 99
const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold'
const primary = `${btn} bg-brand text-white hover:bg-brand-dark`
const secondary = `${btn} border border-line bg-white text-brand hover:bg-[#f3ecff]`
const iconButton = 'relative inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-ink hover:bg-[#f1ebfa]'
const inputClass = 'min-h-12 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm'
const panel = 'rounded-2xl border border-line bg-white p-5 sm:p-6'
const smallTitle = 'font-display text-xl font-extrabold tracking-tight'

function Brand({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg" aria-label="ShopEase home">
    <span className="grid size-10 place-items-center rounded-[13px] bg-brand text-white shadow-[0_3px_8px_#642ec435]"><Icon name="logo" size={24} /></span>
    <span className="font-display text-[23px] font-extrabold tracking-[-0.055em]">Shop<span className="text-brand">Ease</span></span>
  </button>
}

function ProductImage({ product, className = '', card = false }: { product: Product; className?: string; card?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`grid place-items-center bg-[#f1eaf9] p-3 text-center text-sm font-bold text-brand ${className}`} role="img" aria-label={product.name}><span className="grid justify-items-center gap-2"><Icon name="bag" />{product.name}</span></div>
    : <img src={`/shop/${product.id}${card ? '-card' : ''}.webp`} alt={product.name} onError={() => setFailed(true)} className={`block w-full object-cover ${className}`} />
}

function Price({ product }: { product: Product }) {
  return <span className="flex flex-wrap items-baseline gap-x-2"><strong className="font-display text-lg font-extrabold">{money(product.price)}</strong><del className="text-sm text-muted">{money(product.original)}</del></span>
}

function Card({ product, saved, open, toggle }: {product: Product; saved: boolean; open: () => void; toggle: () => void}) {
  return <article className="group relative overflow-hidden rounded-2xl border border-line bg-white hover:border-[#d2bdec]">
    <button onClick={open} className="block w-full text-left focus-visible:-outline-offset-2">
      <ProductImage product={product} card className="aspect-[1.35] sm:aspect-[1.72]" />
      <div className="px-3 pt-2.5 pb-3 sm:px-4">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 text-sm"><span className="text-muted">{product.category}</span><span className="inline-flex items-center gap-1 font-bold"><span className="text-[#bf5700]"><Icon name="star" size={13} filled /></span>{product.rating}</span></div>
        <h3 className="mb-1 font-display text-[15px] leading-snug font-extrabold sm:text-base">{product.name}</h3>
        <Price product={product} />
      </div>
    </button>
    <span className="pointer-events-none absolute top-3 left-2.5 rounded-md bg-[#eee4ff] px-2 py-1 text-xs font-bold text-brand-dark sm:left-3">−{Math.round(100 * (1 - product.price / product.original))}%</span>
    <button onClick={toggle} aria-pressed={saved} aria-label={`${saved ? 'Remove from' : 'Save to'} wishlist: ${product.name}`} className={`absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full ${saved ? 'text-brand' : 'text-ink'}`}><span className="grid size-9 place-items-center rounded-full bg-white shadow-sm"><Icon name="heart" size={20} filled={saved} /></span></button>
  </article>
}

function Quantity({ value, change }: { value: number; change: (value: number) => void }) {
  return <div className="inline-flex w-fit items-center rounded-xl border border-line bg-white">
    <button className={iconButton} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => change(value - 1)}><Icon name="minus" size={16} /></button>
    <output aria-label="Quantity" className="min-w-7 text-center text-sm font-bold">{value}</output>
    <button className={iconButton} aria-label="Increase quantity" disabled={value >= 99} onClick={() => change(value + 1)}><Icon name="plus" size={16} /></button>
  </div>
}

function Empty({ icon, title, text, action, onClick }: {icon: IconName; title: string; text: string; action: string; onClick: () => void}) {
  return <div className={`${panel} grid justify-items-center gap-3 py-12 text-center`}><span className="grid size-15 place-items-center rounded-2xl bg-[#eee5ff] text-brand"><Icon name={icon} size={28} /></span><h2 className={smallTitle}>{title}</h2><p className="max-w-md text-sm text-muted">{text}</p><button className={`${primary} mt-2`} onClick={onClick}>{action}</button></div>
}

function Summary({ lines, children }: { lines: Line[]; children: ReactNode }) {
  const total = subtotal(lines)
  const fee = shipping(total)
  return <aside className={`${panel} self-start`}><h2 className={`${smallTitle} mb-4`}>Order summary</h2>
    <dl className="space-y-3 text-sm"><div className="flex justify-between gap-3"><dt className="text-muted">Subtotal</dt><dd>{money(total)}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted">Delivery</dt><dd>{fee ? money(fee) : 'Free'}</dd></div><div className="flex justify-between gap-3 border-t border-line pt-3 text-base font-bold"><dt>Total</dt><dd>{money(total + fee)}</dd></div></dl>
    {children}
  </aside>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [campaign, setCampaign] = useState(0)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All products')
  const [sort, setSort] = useState('featured')
  const [selected, setSelected] = useState(products[0])
  const [origin, setOrigin] = useState<Screen>('home')
  const [option, setOption] = useState(products[0].options[0])
  const [quantity, setQuantity] = useState(1)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [cart, setCart] = useState<Line[]>([])
  const [checkout, setCheckout] = useState<'cart' | 'direct'>('cart')
  const [direct, setDirect] = useState<Line[]>([])
  const [addresses, setAddresses] = useState<Address[]>([])
  const [addressId, setAddressId] = useState<number>()
  const [editing, setEditing] = useState<Address>()
  const [addressReturn, setAddressReturn] = useState<Screen>('checkout')
  const [method, setMethod] = useState('UPI')
  const [orders, setOrders] = useState<Order[]>([])
  const [activeOrder, setActiveOrder] = useState<Order>()
  const [orderReturn, setOrderReturn] = useState<Screen>('home')
  const [account, setAccount] = useState<{name: string; email: string}>()
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [suggestions, setSuggestions] = useState('')
  const [feedbackReceipt, setFeedbackReceipt] = useState<{rating: number; comments: string; suggestions: string}>()
  const [feedbackError, setFeedbackError] = useState(false)
  const [offersEnabled, setOffersEnabled] = useState(true)
  const [notice, setNotice] = useState('')
  const mainRef = useRef<HTMLElement>(null)
  const mounted = useRef(false)
  const currentCampaign = campaigns[campaign]
  const count = cart.reduce((n, p) => n + p.quantity, 0)
  const checkoutLines = checkout === 'cart' ? cart : direct
  const address = addresses.find(item => item.id === addressId)
  const activeTab = screen === 'listing' ? (filter === 'Search' || filter === 'Offers' || filter === 'All products' ? 'home' : 'categories') : screen === 'detail' ? (origin === 'listing' ? (categories.some(category => category.name === filter) ? 'categories' : 'home') : origin) : ['orders', 'addresses', 'settings', 'feedback', 'thanks'].includes(screen) ? 'profile' : ['checkout', 'confirmation'].includes(screen) ? 'cart' : screen

  useEffect(() => {
    if (mounted.current) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
    mounted.current = true
  }, [screen])

  function go(next: Screen) { setNotice(''); setScreen(next) }
  function list(next: string) { setFilter(next); setSort('featured'); if (next !== 'Search') setQuery(''); go('listing') }
  function showProduct(product: Product) { setSelected(product); setOption(product.options[0]); setQuantity(1); setOrigin(screen); go('detail') }
  function toggleWish(product: Product) {
    const saved = wishlist.includes(product.id)
    setWishlist(items => saved ? items.filter(item => item !== product.id) : [...items, product.id])
    setNotice(saved ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`)
  }
  function addToCart() {
    const line = { product: selected, quantity, option }
    setCart(items => items.some(item => lineKey(item) === lineKey(line)) ? items.map(item => lineKey(item) === lineKey(line) ? { ...item, quantity: Math.min(item.quantity + quantity, 99) } : item) : [...items, line])
    go('cart')
  }
  function buyNow() { setDirect([{ product: selected, quantity, option }]); setCheckout('direct'); go('checkout') }
  function editAddress(returnTo: Screen, item?: Address) { setEditing(item); setAddressReturn(returnTo); go('address') }
  function saveAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const item = { id: editing?.id ?? Date.now(), name: value('name'), street: value('street'), city: value('city'), state: value('state'), postal: value('postal') }
    if (![item.name, item.street, item.city, item.state, item.postal].every(Boolean)) return
    setAddresses(items => editing ? items.map(existing => existing.id === item.id ? item : existing) : [...items, item])
    setAddressId(item.id)
    go(addressReturn)
  }
  function placeOrder() {
    if (!address || !checkoutLines.length) return
    const value = subtotal(checkoutLines)
    const arrival = new Date()
    arrival.setDate(arrival.getDate() + 4)
    const order = { id: `SE-${Date.now().toString().slice(-7)}`, lines: checkoutLines, total: value + shipping(value), arrival: arrival.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }), address, method }
    setOrders(items => [order, ...items]); setActiveOrder(order); setOrderReturn('home')
    if (checkout === 'cart') setCart([])
    setDirect([]); go('confirmation')
  }
  function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email'))
    const name = String(data.get('name') ?? '').trim() || email.split('@')[0]
    setAccount({ name, email }); go('home')
  }
  function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!rating) { setFeedbackError(true); return }
    setFeedbackReceipt({ rating, comments: feedback.trim(), suggestions: suggestions.trim() })
    setRating(0); setFeedback(''); setSuggestions(''); setFeedbackError(false); go('thanks')
  }

  const catalog = products.filter(product => filter === 'All products' || filter === 'Offers' || (filter === 'Search' ? `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()) : product.category === filter))
  if (sort === 'low') catalog.sort((a, b) => a.price - b.price)
  if (sort === 'high') catalog.sort((a, b) => b.price - a.price)
  if (sort === 'rating') catalog.sort((a, b) => Number(b.rating) - Number(a.rating))
  if (sort === 'featured' && filter === 'Offers') catalog.sort((a, b) => a.price / a.original - b.price / b.original)

  const grid = (items: Product[]) => <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{items.map(product => <Card key={product.id} product={product} saved={wishlist.includes(product.id)} open={() => showProduct(product)} toggle={() => toggleWish(product)} />)}</div>
  const title = (heading: string, sub: string, back?: Screen) => <div className="mb-5">
    {back && <button onClick={() => go(back)} className="mb-2 inline-flex min-h-11 items-center gap-2 rounded-lg pr-3 text-sm font-bold text-brand"><Icon name="back" size={18} /> Back</button>}
    <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{heading}</h1><p className="mt-2 text-sm text-muted sm:text-base">{sub}</p>
  </div>
  const categoryGrid = (large = false) => <div className={`grid grid-cols-3 gap-2.5 sm:gap-3 ${large ? '' : 'md:grid-cols-6'}`}>
    {categories.map(category => <button key={category.name} onClick={() => list(category.name)} className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-line bg-white px-1 text-center font-bold hover:border-[#cbb4eb] hover:bg-[#fcfaff] ${large ? 'min-h-28 sm:min-h-36' : 'min-h-[87px]'}`}><span className={`grid size-10 place-items-center rounded-[13px] ${category.tint}`}><Icon name={category.icon} size={23} /></span><span className="text-sm leading-tight">{category.name}</span></button>)}
  </div>
  const sectionLink = (label: string, action: () => void) => <button onClick={action} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md text-sm font-bold text-brand hover:text-brand-dark">{label}<Icon name="arrow" size={17} /></button>
  const addressLabel = (item: Address) => <><strong>{item.name}</strong><br />{item.street}, {item.city}, {item.state} {item.postal}</>
  const compactLines = (items: Line[]) => <ul className="divide-y divide-line">{items.map(line => <li key={lineKey(line)} className="flex items-center gap-3 py-3">
    <ProductImage key={line.product.id} product={line.product} className="aspect-square max-w-14 shrink-0 rounded-lg" />
    <div className="min-w-0 flex-1"><strong className="text-sm">{line.product.name}</strong><p className="text-sm text-muted">{line.option} · Qty {line.quantity}</p></div><strong className="text-right text-sm">{money(line.product.price * line.quantity)}</strong>
  </li>)}</ul>
  const profileMenu: {icon: IconName; label: string; screen: Screen; description: string}[] = [
    { icon: 'box', label: 'Order history', screen: 'orders', description: `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} this session` },
    { icon: 'pin', label: 'Saved addresses', screen: 'addresses', description: `${addresses.length} saved` },
    { icon: 'settings', label: 'Settings', screen: 'settings', description: 'Manage your storefront preferences' },
    { icon: 'message', label: 'Give feedback', screen: 'feedback', description: 'Share your experience with ShopEase' },
  ]
  const quiet = screen === 'splash' || screen === 'login'

  return <div className="min-h-screen">
    <a href="#main-content" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:fixed focus:top-1 focus:left-1">Skip to content</a>
    {!quiet && <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1312px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5 sm:px-8 lg:h-[73px] lg:flex-nowrap lg:py-0">
        <Brand onClick={() => go('home')} />
        <form onSubmit={event => { event.preventDefault(); list(query.trim() ? 'Search' : 'All products') }} role="search" className="order-last flex h-11 w-full items-center rounded-xl border border-line bg-[#f7f5fa] pl-3 text-muted lg:order-none lg:ml-9 lg:max-w-[560px] lg:flex-1">
          <button type="submit" aria-label="Search products" className="grid size-11 shrink-0 place-items-center rounded-lg"><Icon name="search" size={20} /></button>
          <input aria-label="Search products" placeholder="Search for products, brands, and more" value={query} onChange={event => setQuery(event.target.value)} className="h-full min-w-0 flex-1 rounded-r-xl pr-3 text-sm text-ink placeholder:text-muted" />
        </form>
        <div className="flex items-center gap-1 sm:gap-2">
          <button aria-label="Wishlist" onClick={() => go('wishlist')} className={iconButton}><Icon name="heart" /></button>
          <button aria-label={`Cart, ${count} items`} onClick={() => go('cart')} className={iconButton}><Icon name="cart" />{count > 0 && <span className="absolute top-0 right-0 rounded-full bg-brand px-1.5 text-xs font-bold text-white">{count}</span>}</button>
          <span className="mx-1 hidden h-7 w-px bg-line sm:block" />
          <button onClick={() => { if (!account) setAuthMode('login'); go(account ? 'profile' : 'login') }} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-bold hover:bg-[#f1ebfa]" aria-label={account ? 'Open profile' : 'Sign in'}><Icon name="user" size={20} /><span className="hidden max-w-28 truncate sm:inline">{account ? account.name : 'Sign in'}</span></button>
        </div>
      </div>
    </header>}

    <main id="main-content" ref={mainRef} tabIndex={-1} className={`mx-auto max-w-[1312px] px-4 outline-none sm:px-8 ${quiet ? 'py-10' : 'pt-5 pb-28 sm:pt-6'}`}>
      <span role="status" className="sr-only">{notice}</span>
      {screen === 'home' && <>
        {offersEnabled && <section aria-label="ShopEase promotions" className="relative isolate min-h-[286px] overflow-hidden rounded-[21px] text-white sm:min-h-[292px]" style={{ backgroundColor: currentCampaign.color }}>
          <img key={currentCampaign.image} src={`/shop/${currentCampaign.image}.webp`} alt="" className={`absolute inset-y-0 right-0 -z-20 h-full object-cover ${campaign === 0 ? 'w-full object-[66%_center] sm:w-[76%] sm:object-contain sm:object-right' : 'w-[70%] object-center sm:w-[49%]'}`} onError={event => { event.currentTarget.hidden = true }} />
          <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(90deg, ${currentCampaign.color} 4%, ${currentCampaign.color}f7 24%, ${currentCampaign.color}cf 42%, ${currentCampaign.color}35 66%, transparent 94%)` }} />
          <div className="relative px-5 pt-6 pb-11 sm:px-10 sm:pt-7 lg:px-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffffff47] bg-[#ffffff17] px-3 py-1 text-xs font-bold tracking-[0.14em]"><Icon name="beauty" size={14} />{currentCampaign.tag}</span>
            <h1 className="mt-2.5 font-display text-[36px] leading-[1.04] font-extrabold tracking-[-0.055em] sm:text-[53px]">{currentCampaign.top}<br />{currentCampaign.bottom}</h1>
            <p className="mt-2.5 max-w-[205px] text-sm font-medium text-[#f4eaff] sm:max-w-none sm:text-base">{currentCampaign.text}</p>
            <button className={`${btn} mt-4 bg-white text-[#431986] hover:bg-[#eee4ff]`} onClick={() => list(currentCampaign.filter)}>{currentCampaign.call}<Icon name="arrow" size={17} /></button>
          </div>
          <div className="absolute right-3 bottom-0 flex items-center sm:right-5" aria-label="Choose a promotion">{campaigns.map((item, index) => <button key={item.tag} aria-label={item.tag} aria-pressed={index === campaign} onClick={() => setCampaign(index)} className="grid h-11 w-11 place-items-center rounded-full"><span className={`h-2 rounded-full ${index === campaign ? 'w-6 bg-white' : 'w-2 border border-white bg-[#ffffff75]'}`} /></button>)}</div>
        </section>}
        {!offersEnabled && <h1 className="font-display text-3xl font-extrabold">Welcome to ShopEase</h1>}
        <section className="mt-4 sm:mt-5" aria-labelledby="home-categories"><div className="mb-1.5 flex items-center justify-between gap-2"><h2 id="home-categories" className="font-display text-[22px] font-extrabold tracking-tight sm:text-[25px]">Shop by Category</h2>{sectionLink('View all', () => go('categories'))}</div>{categoryGrid()}</section>
        <section className="mt-4 sm:mt-5" aria-labelledby="home-featured"><div className="mb-3 flex items-end justify-between gap-2"><div><h2 id="home-featured" className="font-display text-[22px] font-extrabold tracking-tight sm:text-[25px]">Featured Products</h2><p className="mt-0.5 text-sm text-muted">Popular picks worth adding to your cart.</p></div>{sectionLink('View all', () => list('All products'))}</div>{grid(products.slice(0, 4))}</section>
        <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5d7ff] bg-[#f0e8fe] p-4 sm:p-5"><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-brand"><Icon name="truck" /></span><div><h2 className="font-display font-extrabold">Free delivery from ₹2,999</h2><p className="text-sm text-muted">Delivery is calculated at checkout.</p></div></div>{sectionLink('Browse offers', () => list('Offers'))}</section>
      </>}

      {screen === 'categories' && <>{title('Categories', 'Find something for every part of your day.')}{categoryGrid(true)}</>}

      {screen === 'listing' && <>{title(filter === 'Search' ? 'Search results' : filter, filter === 'Search' ? `Showing results for “${query.trim()}”` : filter === 'Offers' ? 'Our best deals, all in one place.' : 'Explore the ShopEase collection.', categories.some(item => item.name === filter) ? 'categories' : 'home')}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-bold text-muted">{catalog.length} {catalog.length === 1 ? 'product' : 'products'}</p><label className="flex items-center gap-2 text-sm font-bold">Sort by <select value={sort} onChange={event => setSort(event.target.value)} className="min-h-11 rounded-xl border border-line bg-white px-3"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
        {catalog.length ? grid(catalog) : <Empty icon="search" title="No products found" text="Try a different search or browse the full collection." action="Browse all products" onClick={() => list('All products')} />}
      </>}

      {screen === 'wishlist' && <>{title('Wishlist', 'Keep your favorites in one place.')}
        {wishlist.length ? grid(products.filter(product => wishlist.includes(product.id))) : <Empty icon="heart" title="Your wishlist is empty" text="Tap the heart on any product to save it here." action="Discover products" onClick={() => list('All products')} />}
      </>}

      {screen === 'detail' && <>
        <button onClick={() => go(origin)} className="mb-3 inline-flex min-h-11 items-center gap-2 rounded-lg pr-3 text-sm font-bold text-brand"><Icon name="back" size={18} /> Back to browsing</button>
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          <ProductImage key={selected.id} product={selected} className="aspect-square max-h-[530px] rounded-2xl" />
          <section className={panel}><div className="flex items-center justify-between gap-2"><span className="text-sm font-bold text-brand">{selected.category}</span><button className={`${iconButton} ${wishlist.includes(selected.id) ? 'text-brand' : ''}`} aria-pressed={wishlist.includes(selected.id)} aria-label="Save product to wishlist" onClick={() => toggleWish(selected)}><Icon name="heart" filled={wishlist.includes(selected.id)} /></button></div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{selected.name}</h1><p className="my-3 flex items-center gap-2 text-sm font-bold"><span className="text-[#bf5700]"><Icon name="star" size={16} filled /></span>{selected.rating} / 5 customer rating</p>
            <Price product={selected} /><p className="my-4 text-sm leading-relaxed text-muted sm:text-base">{selected.description}</p>
            <fieldset className="mb-4"><legend className="mb-2 text-sm font-bold">{selected.optionLabel}</legend><div className="flex flex-wrap gap-2">{selected.options.map(item => <button type="button" key={item} aria-pressed={option === item} onClick={() => setOption(item)} className={`${secondary} ${option === item ? 'border-brand bg-[#f0e7ff]' : ''}`}>{item}</button>)}</div></fieldset>
            <p className="mb-2 text-sm font-bold">Quantity</p><Quantity value={quantity} change={setQuantity} />
            <div className="mt-5 flex flex-wrap gap-2"><button onClick={addToCart} className={`${secondary} flex-1`}><Icon name="cart" size={18} />Add to Cart</button><button onClick={buyNow} className={`${primary} flex-1`}>Buy Now<Icon name="arrow" size={18} /></button></div>
          </section>
        </div>
      </>}

      {screen === 'cart' && <>{title('Shopping cart', `${count} ${count === 1 ? 'item' : 'items'} in your cart`)}
        {cart.length ? <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]"><ul className={`${panel} divide-y divide-line`}>{cart.map(line => <li key={lineKey(line)} className="flex gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
          <ProductImage product={line.product} className="aspect-square max-w-18 shrink-0 self-start rounded-xl sm:max-w-24" />
          <div className="flex min-w-0 flex-1 flex-wrap justify-between gap-x-3"><div><h2 className="font-display text-base font-extrabold">{line.product.name}</h2><p className="text-sm text-muted">{line.option} · {money(line.product.price)} each</p></div><strong>{money(line.product.price * line.quantity)}</strong>
            <div className="mt-2 flex w-full flex-wrap items-center gap-x-3"><Quantity value={line.quantity} change={value => setCart(items => items.map(item => lineKey(line) === lineKey(item) ? { ...item, quantity: value } : item))} /><button className="min-h-11 rounded-lg text-sm font-bold text-brand" onClick={() => setCart(items => items.filter(item => lineKey(line) !== lineKey(item)))}>Remove</button></div></div>
        </li>)}</ul><Summary lines={cart}><button className={`${primary} mt-5 w-full`} onClick={() => { setCheckout('cart'); go('checkout') }}>Continue to Checkout<Icon name="arrow" size={17} /></button></Summary></div> : <Empty icon="cart" title="Your cart is empty" text="Discover something you like and add it to your cart." action="Start shopping" onClick={() => go('home')} />}
      </>}

      {screen === 'checkout' && <>{title('Checkout', 'Review your delivery and choose a payment method.', checkout === 'direct' ? 'detail' : 'cart')}
        {checkoutLines.length ? <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]"><div className="space-y-4">
          <section className={panel}><h2 className={smallTitle}>Delivery address</h2>
            {addresses.length ? <div className="mt-3 space-y-2">{addresses.map(item => <label key={item.id} className="flex min-h-11 items-center gap-3 rounded-xl border border-line p-3 text-sm"><input type="radio" name="delivery" checked={addressId === item.id} onChange={() => setAddressId(item.id)} className="size-4 shrink-0 accent-brand" /><span>{addressLabel(item)}</span></label>)}</div> : <p className="mt-2 text-sm text-muted">Add an address to complete your order.</p>}
            <button className={`${secondary} mt-4`} onClick={() => editAddress('checkout')}><Icon name="plus" size={17} />Add address</button>
          </section>
          <section className={panel}><h2 className={smallTitle}>Payment method</h2><p className="mt-2 mb-3 text-sm text-muted">Simulated only. Do not enter real payment details.</p>
            <div role="group" aria-label="Payment method" className="space-y-2">{([{ label: 'UPI', icon: 'phone' }, { label: 'Card', icon: 'card' }, { label: 'Cash on delivery', icon: 'cash' }] as const).map(item => <label key={item.label} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 text-sm font-bold ${method === item.label ? 'border-brand bg-[#f5efff]' : 'border-line'}`}><input name="payment" type="radio" checked={method === item.label} onChange={() => setMethod(item.label)} className="size-4 accent-brand" /><Icon name={item.icon} size={19} />{item.label}</label>)}</div>
          </section>
        </div><Summary lines={checkoutLines}><div className="mt-3">{compactLines(checkoutLines)}</div><button disabled={!address} className={`${primary} mt-3 w-full disabled:bg-[#e8e0f3] disabled:text-[#554365]`} onClick={placeOrder}>Place Order<Icon name="arrow" size={17} /></button></Summary></div> : <Empty icon="cart" title="Nothing to check out" text="Add a product before placing an order." action="Browse products" onClick={() => list('All products')} />}
      </>}

      {screen === 'address' && <>{title(editing ? 'Edit delivery address' : 'Add delivery address', 'Tell us where to deliver your order.', addressReturn)}<form onSubmit={saveAddress} className={`${panel} max-w-2xl space-y-4`}>
        {([{ key: 'name', label: 'Full name', auto: 'name' }, { key: 'street', label: 'Street address', auto: 'street-address' }, { key: 'city', label: 'City', auto: 'address-level2' }, { key: 'state', label: 'State', auto: 'address-level1' }, { key: 'postal', label: 'Postal code', auto: 'postal-code' }] as const).map(item => <label key={item.key} className="grid gap-1.5 text-sm font-bold">{item.label}<input className={inputClass} name={item.key} required pattern={item.key === 'postal' ? '[0-9]{6}' : '.*\\S.*'} title={item.key === 'postal' ? 'Enter a 6-digit postal code' : undefined} inputMode={item.key === 'postal' ? 'numeric' : undefined} autoComplete={item.auto} defaultValue={editing?.[item.key] ?? (item.key === 'name' ? account?.name : '')} /></label>)}
        <button className={primary} type="submit">Save address</button>
      </form></>}

      {screen === 'confirmation' && activeOrder && <div className={`${panel} mx-auto max-w-2xl`}>
        <div className="grid justify-items-center gap-2 text-center"><span className="grid size-15 place-items-center rounded-full bg-[#dff5eb] text-[#156549]"><Icon name="check" size={31} /></span><h1 className="font-display text-3xl font-extrabold">Order confirmed!</h1><p className="text-sm text-muted">Demo order <strong>{activeOrder.id}</strong> was placed successfully.</p></div>
        <div className="my-5 rounded-xl bg-paper p-3 text-sm"><p className="flex items-center gap-2 font-bold"><Icon name="truck" size={20} /> Estimated delivery: {activeOrder.arrival}</p><p className="mt-2 text-muted">{addressLabel(activeOrder.address)}</p></div>
        {compactLines(activeOrder.lines)}
        <div className="mt-2 flex flex-wrap justify-between gap-2 border-t border-line pt-3 text-sm"><span>Payment: {activeOrder.method} (simulated)</span><strong>Total {money(activeOrder.total)}</strong></div>
        <button className={`${primary} mt-5 w-full`} onClick={() => go(orderReturn)}>{orderReturn === 'orders' ? 'Back to order history' : 'Continue shopping'}</button>
      </div>}

      {screen === 'profile' && <>{title('Profile', 'Manage your ShopEase experience.')}<div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
        <section className={`${panel} self-start`}><div className="flex items-center gap-3"><span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-[#eee5ff] text-brand"><Icon name="user" size={25} /></span><div className="min-w-0"><h2 className={smallTitle}>{account?.name ?? 'Guest shopper'}</h2><p className="break-all text-sm text-muted">{account?.email ?? 'Sign in to try a demo profile.'}</p></div></div><button className={`${account ? secondary : primary} mt-4`} onClick={() => { if (account) { setAccount(undefined); setNotice('Signed out of demo profile.') } else { setAuthMode('login'); go('login') } }}><Icon name={account ? 'signout' : 'user'} size={17} />{account ? 'Sign out' : 'Sign in'}</button></section>
        <section className={`${panel} divide-y divide-line py-1`} aria-label="Profile options">{profileMenu.map(item => <button onClick={() => go(item.screen)} key={item.screen} className="flex w-full items-center gap-3 rounded-lg py-3 text-left hover:text-brand"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f2ebfd] text-brand"><Icon name={item.icon} size={20} /></span><span className="flex-1"><strong className="block text-sm">{item.label}</strong><span className="text-sm text-muted">{item.description}</span></span><Icon name="right" size={18} /></button>)}</section>
      </div><button className="mt-3 min-h-11 rounded-md text-sm font-bold text-brand" onClick={() => go('splash')}>ShopEase welcome screen</button></>}

      {screen === 'orders' && <>{title('Order history', 'Review orders placed in this session.', 'profile')}{orders.length ? <ul className={`${panel} divide-y divide-line`}>{orders.map(order => <li key={order.id}><button className="flex min-h-15 w-full flex-wrap items-center justify-between gap-2 rounded-lg py-3 text-left text-sm" onClick={() => { setActiveOrder(order); setOrderReturn('orders'); go('confirmation') }}><span><strong>{order.id}</strong><span className="ml-3 text-muted">{order.lines.reduce((sum, line) => sum + line.quantity, 0)} items</span></span><span className="inline-flex items-center gap-2 font-bold text-brand">{money(order.total)}<Icon name="right" size={16} /></span></button></li>)}</ul> : <Empty icon="box" title="No orders yet" text="Your demo orders will appear here after checkout." action="Browse products" onClick={() => list('All products')} />}</>}

      {screen === 'addresses' && <>{title('Saved addresses', 'Manage delivery addresses for this session.', 'profile')}{addresses.length ? <ul className={`${panel} max-w-2xl divide-y divide-line`}>{addresses.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"><p>{addressLabel(item)}</p><button className={secondary} onClick={() => editAddress('addresses', item)}>Edit</button></li>)}</ul> : <p className="text-sm text-muted">No addresses saved yet.</p>}<button className={`${primary} mt-4`} onClick={() => editAddress('addresses')}><Icon name="plus" size={18} />Add address</button></>}

      {screen === 'settings' && <>{title('Settings', 'Preferences apply for this session only.', 'profile')}<label className={`${panel} flex max-w-2xl items-center gap-4`}><span className="flex-1"><strong className="block">Promotional banners</strong><span className="text-sm text-muted">Show campaign offers on the Home screen.</span></span><span className="grid size-11 shrink-0 place-items-center"><input type="checkbox" checked={offersEnabled} onChange={event => setOffersEnabled(event.target.checked)} className="size-5 accent-brand" /></span></label></>}

      {screen === 'feedback' && <>{title('Give feedback', 'Tell us what worked and what we could improve.', 'profile')}<form onSubmit={submitFeedback} className={`${panel} max-w-2xl space-y-4`}>
        <fieldset><legend className="text-sm font-bold">How was your experience? (required)</legend><div className="mt-1 flex flex-wrap">{[1, 2, 3, 4, 5].map(value => <label key={value} className="relative grid size-11 cursor-pointer place-items-center rounded-md focus-within:outline-2 focus-within:outline-brand"><input className="sr-only" type="radio" name="rating" value={value} checked={rating === value} aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`} onChange={() => { setRating(value); setFeedbackError(false) }} /><span className={value <= rating ? 'text-[#b34c00]' : 'text-muted'}><Icon name="star" size={27} filled={value <= rating} /></span></label>)}</div>{feedbackError && <p role="alert" className="text-sm font-bold text-[#942b3d]">Choose a star rating before submitting.</p>}</fieldset>
        <label className="grid gap-2 text-sm font-bold">Comments<textarea className={`${inputClass} min-h-26`} placeholder="What was your experience like?" value={feedback} onChange={event => setFeedback(event.target.value)} /></label>
        <label className="grid gap-2 text-sm font-bold">Suggestions<textarea className={`${inputClass} min-h-26`} placeholder="What should we improve?" value={suggestions} onChange={event => setSuggestions(event.target.value)} /></label>
        <p className="text-sm text-muted">This is a demo. Your feedback won’t be sent to a server.</p><button type="submit" className={primary}>Submit Feedback</button>
      </form></>}

      {screen === 'thanks' && feedbackReceipt && <div className={`${panel} mx-auto max-w-xl`}><div className="grid justify-items-center gap-3 py-6 text-center"><span className="grid size-15 place-items-center rounded-2xl bg-[#eee5ff] text-brand"><Icon name="message" size={28} /></span><h1 className="font-display text-3xl font-extrabold">Thank you for your feedback!</h1><p className="text-sm text-muted">You rated your ShopEase experience {feedbackReceipt.rating} out of 5. Your feedback was not sent to a server.</p>{(feedbackReceipt.comments || feedbackReceipt.suggestions) && <dl className="w-full space-y-2 rounded-xl bg-paper p-3 text-left text-sm [overflow-wrap:anywhere]">{feedbackReceipt.comments && <div><dt className="font-bold">Your comments</dt><dd className="whitespace-pre-wrap text-muted">{feedbackReceipt.comments}</dd></div>}{feedbackReceipt.suggestions && <div><dt className="font-bold">Your suggestions</dt><dd className="whitespace-pre-wrap text-muted">{feedbackReceipt.suggestions}</dd></div>}</dl>}<button className={`${primary} mt-2`} onClick={() => go('profile')}>Back to Profile</button></div></div>}

      {screen === 'splash' && <section className="mx-auto grid min-h-[72vh] max-w-3xl place-items-center rounded-3xl bg-[#251043] p-6 text-center text-white"><div className="grid justify-items-center gap-4"><span className="grid size-20 place-items-center rounded-[24px] bg-brand"><Icon name="logo" size={45} /></span><p className="text-sm font-bold tracking-widest text-[#e4cbff]">WELCOME TO SHOPEASE</p><h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Good finds, great days.</h1><p className="text-base text-[#f3eaff]">Discover everyday favorites and fresh deals.</p><div className="mt-2 flex flex-wrap justify-center gap-2"><button className={secondary} onClick={() => go('home')}>Start shopping<Icon name="arrow" size={18} /></button><button className={primary} onClick={() => { setAuthMode('login'); go('login') }}>Sign in</button></div></div></section>}

      {screen === 'login' && <div className={`${panel} mx-auto max-w-lg`}><Brand onClick={() => go('home')} /><h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">{authMode === 'login' ? 'Welcome back' : 'Create your demo profile'}</h1><p className="my-3 text-sm text-muted">Use sample credentials. This demo doesn’t create or verify accounts, and passwords aren’t saved.</p>
        <form onSubmit={authenticate} key={authMode} className="space-y-4">
          {authMode === 'signup' && <label className="grid gap-1.5 text-sm font-bold">Name<input className={inputClass} name="name" autoComplete="name" required /></label>}
          <label className="grid gap-1.5 text-sm font-bold">Email<input className={inputClass} name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label className="grid gap-1.5 text-sm font-bold">Password<input className={inputClass} name="password" type="password" minLength={6} autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'} placeholder="At least 6 characters" required /></label>
          <button className={`${primary} w-full`} type="submit">{authMode === 'login' ? 'Sign in' : 'Sign up'}</button>
        </form><div className="mt-2 flex flex-wrap justify-between gap-x-3"><button className="min-h-11 text-sm font-bold text-brand" onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}>{authMode === 'login' ? 'Create a demo profile' : 'Already have a profile? Sign in'}</button><button className="min-h-11 text-sm font-bold text-muted" onClick={() => go('splash')}>Back to welcome</button></div>
      </div>}
    </main>

    {!quiet && <nav aria-label="Bottom navigation" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white shadow-[0_-4px_24px_#26113d0b]">
      <div className="mx-auto grid max-w-[650px] grid-cols-5 gap-0.5 px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] sm:gap-3 sm:px-3">
        {tabs.map(tab => <button key={tab.screen} onClick={() => go(tab.screen)} aria-current={activeTab === tab.screen ? 'page' : undefined} className={`relative flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 text-sm font-bold hover:bg-[#f5effc] ${activeTab === tab.screen ? 'text-brand' : 'text-muted'}`}>
          <span className={`relative grid h-[26px] w-11 place-items-center rounded-full ${activeTab === tab.screen ? 'bg-[#eee5fd]' : ''}`}><Icon name={tab.icon} size={19} />{tab.screen === 'cart' && count > 0 && <span className="absolute -top-1 -right-1 rounded-full bg-brand px-1 text-xs text-white" aria-label={`${count} items`}>{count}</span>}</span><span>{tab.label}</span>
        </button>)}
      </div>
    </nav>}
  </div>
}
