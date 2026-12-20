import { useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { X, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const designs = [
  [31,'Ocean Swirls','Classic'], [27,'Chocolate Curl','Chocolate'],
  [29,'Pink Rosettes','Floral'], [11,'Blue & Gold','Classic'],
  [19,'Rose Gown','Theme'], [12,'Chocolate Drip','Chocolate'],
  [40,'Roses & Pearls','Floral'], [17,'Golden Birthday','Classic'],
  [32,'Peach Rosettes','Floral'], [8,'Cherry Cupcakes','Classic'],
  [23,'Sunshine Swirls','Classic'], [35,'Tulip Garden','Floral'],
  [1,'Cartoon Party','Theme'], [13,'Pink Butterflies','Theme'],
  [14,'Makeup Studio','Theme'], [16,'Mint & Pearls','Classic'],
  [18,'Cricket Jersey','Theme'], [20,'Pearl Spiral','Classic'],
  [22,'Two-Tier Ribbon','Floral'], [24,'Blue Gamer','Theme'],
  [25,'Sweethearts','Theme'], [26,'Green Gamer','Theme'],
  [28,'Blue Blossoms','Floral'], [33,'Chocolate Tower','Chocolate'],
  [34,'Choco Crunch','Chocolate'], [36,'Cookies & Chocolate','Chocolate'],
  [37,'Twin Clouds','Theme'], [38,'Cartoon Friends','Theme'],
  [39,'Lime Swirls','Classic'], [41,'Butterfly Garden','Theme'],
  [42,'Pink & White','Floral'], [44,'Aqua Ruffles','Classic'],
  [45,'Golden Swirls','Classic'], [46,'Pastel Bouquet','Floral'],
  [47,'Cream & Gold','Classic'], [48,'Pink Frame','Floral'],
  [3,'Birthday Bento','Classic'], [4,'Blue Birthday','Classic'],
  [9,'Heart Bento','Theme'], [49,'Little Hearts','Classic'],
]

function CakeCard({design, onOpen, tabIndex}) {
  const [id, name] = design
  return <button className="cakeCard" tabIndex={tabIndex} onClick={onOpen}>
    <img src={'/gallery/'+id+'.webp'} loading="lazy" alt=""/>
    <span>{name}</span>
  </button>
}

function CakeViewer({designs, start, chat, onClose}) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const [index,setIndex] = useState(start)
  const [direction,setDirection] = useState(0)
  const [id,name] = designs[index]

  function step(delta) {
    setDirection(delta)
    setIndex(current => (current + delta + designs.length) % designs.length)
  }

  return <dialog ref={node => {
    dialog.current = node
    if (node && !node.open) node.showModal()
  }} aria-labelledby="design" onClose={onClose} onClick={e => {
    if(e.target === dialog.current) dialog.current.close()
  }} onKeyDown={e => {
    if(e.key === 'ArrowLeft') step(-1)
    if(e.key === 'ArrowRight') step(1)
  }}>
    <button className="close" aria-label="Close photo" onClick={() => dialog.current.close()}><X/></button>
    <article>
      <div className="viewer" onTouchStart={e => { touch.current = e.touches[0] }}
        onTouchEnd={e => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.clientX
          const dy = e.changedTouches[0].clientY - touch.current.clientY
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1)
          touch.current = null
        }}>
        <img key={id} src={'/gallery/'+id+'.webp'} style={{'--shift':direction*40+'px'}} alt={name}/>
      </div>
      <div className="viewerNav">
        <button aria-label="Previous cake" onClick={() => step(-1)}><ChevronLeft/></button>
        <div aria-live="polite" aria-atomic="true">
          <h3 id="design">{name}</h3>
          <small>{index+1} of {designs.length}</small>
        </div>
        <button aria-label="Next cake" onClick={() => step(1)}><ChevronRight/></button>
      </div>
      <a className="button" target="_blank" rel="noreferrer" href={chat('I like the '+name+' design from your gallery. Could we discuss the size, price and date?')}>
        <MessageCircle size={19}/>Ask about this design
      </a>
    </article>
  </dialog>
}

function CakeRow({items, onOpen}) {
  const [viewport, carousel] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
    watchFocus: false,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const [first, setFirst] = useState(0)

  useEffect(() => {
    if (!carousel) return
    const update = () => setFirst(carousel.selectedScrollSnap())
    update()
    carousel.on('select', update).on('reInit', update)
    return () => {
      carousel.off('select', update).off('reInit', update)
    }
  }, [carousel])

  function move(direction) {
    if (direction < 0) carousel?.scrollPrev()
    else carousel?.scrollNext()
  }

  function navigate(e) {
    if (!carousel || !['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    move(e.key === 'ArrowLeft' ? -1 : 1)
    const slide = carousel.slideNodes()[carousel.selectedScrollSnap()]
    slide.querySelector('button').focus({preventScroll:true})
  }

  return <div className="carousel" role="group" aria-label="Cake designs">
    <button className="rowArrow previous" aria-label="Previous cakes" aria-controls="cake-row" onClick={() => move(-1)}><ChevronLeft/></button>
    <div ref={viewport} id="cake-row" className="photos" onKeyDown={navigate}>
      <div className="cakeTrack">
        {items.map((design,i) =>
          <div className="cakeSlide" key={design[0]}>
            <CakeCard design={design} tabIndex={i === first ? 0 : -1} onOpen={() => onOpen(i)}/>
          </div>
        )}
      </div>
    </div>
    <button className="rowArrow next" aria-label="Next cakes" aria-controls="cake-row" onClick={() => move(1)}><ChevronRight/></button>
    <small aria-live="polite" aria-atomic="true">{first + 1} of {items.length}</small>
  </div>
}
export default function Gallery({chat}) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const matches = designs.filter(([, ,type]) => filter === 'All' || filter === type)
  return <section id="gallery" className="wrap gallery">
    <h2>Cake Gallery</h2>
    <div className="filters" role="group" aria-label="Filter designs">
      {['All','Floral','Chocolate','Theme','Classic'].map(type =>
        <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}>{type}</button>)}
    </div>
    <CakeRow key={filter} items={matches} onOpen={setSelected}/>
    {selected !== null && <CakeViewer designs={matches} start={selected} chat={chat} onClose={() => setSelected(null)}/>}
  </section>
}


