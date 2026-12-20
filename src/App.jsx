import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X, ShoppingBag, MessageCircle } from 'lucide-react'
import logo from './assets/cake-delight.webp'
import { About, Footer } from './Bakery'
import Gallery from './Gallery'
import './App.css'
const cakes = [
  ['roses', 'Floral Cakes', 'Rose Ribbon Cake'],
  ['cupcakes', 'Cupcakes', 'Cupcakes'],
  ['glass', 'Glass Cakes', 'Glass Cake'],
  ['bento', 'Bento Cakes', 'Butterfly Bento'],
  ['bowl', 'Chocolate Bowls', 'Chocolate Bowl'],
  ['butterfly', 'Theme Cakes', 'Princess Cake'],
]
const photo = key => '/cakes/' + key + '.webp'
const chat = message => 'https://wa.me/917448075411?text=' + encodeURIComponent('Hi Cake Delight! ' + message)
const contact = chat('Could you tell me more about your cakes and prices?')
const order = name => chat("I'd like to order " + name + ". Could you confirm the price and availability?")

function Header() {
  const [open, setOpen] = useState(false)
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return <header onKeyDown={e => {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      document.querySelector('.toggle').focus()
    }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="wrap bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><img src={logo} alt="Cake Delight"/></a>
      <button className="toggle" aria-expanded={open} aria-controls="links" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="links" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a aria-current={!hash || hash === '#home' ? 'page' : undefined} href="#home">Home</a>
        <a aria-current={hash === '#menu' ? 'page' : undefined} href="#menu">Our Menu</a>
        <a aria-current={hash === '#gallery' ? 'page' : undefined} href="#gallery">Gallery</a>
        <a aria-current={hash === '#custom' ? 'page' : undefined} href="#custom">Custom Cakes</a>
        <a aria-current={hash === '#about' ? 'page' : undefined} href="#about">About Us</a>
      </nav>
      <a className="contact" href={contact} target="_blank" rel="noreferrer"><MessageCircle size={19}/>Contact Me</a>
    </div>
  </header>
}

function Icing() { return <div aria-hidden="true" className="icing"/> }

function Banner() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex(i => (i + 1) % cakes.length), 4000)
    return () => clearInterval(timer)
  }, [playing])
  function show(i) {
    setPlaying(false)
    setIndex((i + cakes.length) % cakes.length)
  }
  return <section className="banner" aria-label="Featured cakes" aria-roledescription="carousel">
    <div className="wrap stage">
      <div className="copy">
        <h1>Homemade<br/><em>with love.</em>
          <svg viewBox="0 0 76 68" aria-hidden="true"><path d="M27 57C19 47 -4 23 8 17Q18 10 27 35C28 -3 65 -5 59 15Q56 28 27 57Z"/></svg>
        </h1>
        <p>From little bento cakes to custom creations, I bake every treat to order for your special moments.</p>
        <div className="actions">
          <a className="button" target="_blank" rel="noreferrer" href={order('a cake or dessert')}><ShoppingBag size={20}/>Place Order</a>
          <a className="browse" href="#menu">Explore Menu <ArrowRight size={19}/></a>
        </div>
      </div>
      <div className="product">
        {cakes.map(([key,,name],i) => <img key={key} src={photo(key)} alt={name} aria-hidden={index !== i} className={index === i ? 'active' : ''}/>)}
        <div className="caption" aria-live={playing ? 'off' : 'polite'}>{cakes[index][2]}
          <svg viewBox="0 0 90 60" aria-hidden="true"><path d="M84 5Q77 55 7 41M21 31L5 41L19 54"/></svg>
        </div>
      </div>
      <div className="controls">
        {cakes.map(([key,,name],i) => <button className="dot" key={key} aria-label={'Show '+name} aria-pressed={index===i} onClick={() => show(i)}/>)}
      </div>
    </div>
  </section>
}

export default function App() {
  return <div id="home">
    <Header/>
    <main>
      <Banner/><Icing/>
      <section id="menu" className="wrap">
        <h2>Our Menu</h2>
        <p>Pick a favourite to ask about prices and availability on WhatsApp.</p>
        <div className="collection">
          {cakes.map(([key,name]) => <a key={key} href={order(name.toLowerCase())} target="_blank" rel="noreferrer">
            <img src={photo(key)} alt=""/>{name} <ArrowUpRight size={16}/>
          </a>)}
        </div>
      </section>
      <div className="galleryBand"><Gallery chat={chat}/></div>
      <section id="custom">
        <div className="wrap custom">
          <img src={photo('butterfly')} loading="lazy" alt="A blue and white princess cake with butterfly wings"/>
          <div>
            <h2>Custom Cakes</h2>
            <p>Have a design in mind? Send me a photo, the date and how many people you’re celebrating with. We can choose the flavour and size together.</p>
            <a className="button" target="_blank" rel="noreferrer" href={order('a custom cake')}><MessageCircle size={20}/>Discuss a design</a>
          </div>
        </div>
      </section>
      <Icing/>
      <About/>
      <section className="wrap faq" id="order">
        <h2>How to order</h2>
        <p>Choose a cake, then message me on WhatsApp with your date and the number of guests. I’ll check availability and share a price before you confirm.</p>
        <details>
          <summary>What can I personalise?</summary>
          <p>Tell me your favourite colours, the theme and any wording you’d like on top. Include the exact spelling of names and the age if you’d like a number on the cake.</p>
        </details>
        <details>
          <summary>What size should I choose?</summary>
          <p>A bento cake works well for a small surprise. For a party, share your guest count and whether you’re serving other desserts so I can suggest a size.</p>
        </details>
        <details>
          <summary>How much will my cake cost?</summary>
          <p>Send the design, flavour and size you have in mind for a quote. If you have a budget, include it so we can discuss decorations that fit.</p>
        </details>
        <details>
          <summary>Can I check a date before deciding?</summary>
          <p>Yes. Message me with your preferred date and time, even if you’re still choosing a design. Please wait for my reply to confirm your booking.</p>
        </details>
        <a className="button" target="_blank" rel="noreferrer" href={chat('Could I check availability for a cake? My preferred date is ')}>Check availability <ArrowUpRight size={19}/></a>
      </section>
    </main>
    <Footer contact={contact}/>
  </div>
}
