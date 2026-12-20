import { ArrowUp, Phone } from 'lucide-react'

export function About() {
  return <section id="about" className="wrap story">
    <div>
      <h2>About Us</h2>
      <p>I’m Sabeeha Nakhwa, the baker behind Cake Delight. During the COVID pandemic, I started learning how to bake cakes online and trying out each lesson in my kitchen.</p>
      <p>I kept practising, cake after cake. When I felt ready, I took my first order. That’s how Cake Delight began.</p>
      <p>It’s still a home bakery. When you send me a name, a favourite colour or an idea for a cake, I’m the one who bakes and decorates it for you.</p>
      <span className="signature">Sabeeha Nakhwa</span>
    </div>
  </section>
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.5 16.54L1 23.1l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-5 16.5l-3.2.85.86-3.18A9 9 0 0 1 12 3Z"/>
    <path d="M8.2 6.7c-.7 0-1.9 1.2-1.9 2.7 0 3.3 5.3 8.1 8.9 8.1 1.3 0 2.8-1 2.8-2.5 0-.45-.1-.55-.5-.75l-2.4-1.15c-.38-.16-.62-.13-.87.2l-1 1.18c-.22.24-.45.25-.76.1a9.5 9.5 0 0 1-3.52-3.16c-.2-.32-.16-.51.05-.75l.8-1.05c.2-.28.17-.5.04-.8l-.86-2c-.13-.3-.52-.12-.78-.12Z"/>
  </svg>
}

const year = new Date().getFullYear()

export function Footer({contact}) {
  return <>
    <footer>
      <div className="wrap">
        <div className="footerGrid">
          <div><a className="footerName" href="#home">Cake Delight</a>
            <p>Sabeeha Nakhwa’s home bakery</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#menu">Our Menu</a>
            <a href="#gallery">Cake Gallery</a>
            <a href="#custom">Custom Cakes</a>
            <a href="#about">About Us</a>
            <a href="#order">How to order</a>
          </div>
          <div>
            <h3>Contact Sabeeha</h3>
            <a href="tel:+917448075411"><Phone size={18}/>+91 74480 75411</a>
            <a href={contact} target="_blank" rel="noreferrer"><WhatsAppIcon/>Message on WhatsApp</a>
          </div>
        </div>
        <div className="copyright">© {year} Cake Delight <a href="#home">Back to top <ArrowUp size={16}/></a></div>
      </div>
    </footer>
    <a className="whatsapp" aria-label="Chat with Sabeeha on WhatsApp" href={contact} target="_blank" rel="noreferrer"><WhatsAppIcon/></a>
  </>
}



