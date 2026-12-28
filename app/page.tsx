"use client";

import { FormEvent, useMemo, useState } from "react";

type HomeListing = {
  id: number;
  image: string;
  title: string;
  location: string;
  type: string;
  price: string;
  deposit: string;
  details: string;
  badge: string;
};

const listings: HomeListing[] = [
  {
    id: 1,
    image: "/img/banner/types/apartment.webp",
    title: "A quiet home above the city",
    location: "Seongsu-dong, Seoul",
    type: "Apartment",
    price: "₩1,200,000",
    deposit: "₩10,000,000 deposit",
    details: "2 beds  ·  1 bath  ·  58 m²",
    badge: "FEATURED",
  },
  {
    id: 2,
    image: "/img/banner/types/villa.webp",
    title: "Light-filled villa near the park",
    location: "Haeundae, Busan",
    type: "Villa",
    price: "₩980,000",
    deposit: "₩5,000,000 deposit",
    details: "2 beds  ·  1 bath  ·  64 m²",
    badge: "NEW THIS WEEK",
  },
  {
    id: 3,
    image: "/img/banner/types/house.webp",
    title: "A little more room to grow",
    location: "Aewol-eup, Jeju",
    type: "House",
    price: "₩1,450,000",
    deposit: "₩15,000,000 deposit",
    details: "3 beds  ·  2 baths  ·  92 m²",
    badge: "POPULAR",
  },
];

const cities = [
  { name: "Seoul", count: "1,240 homes", image: "/img/banner/cities/SEOUL.webp" },
  { name: "Busan", count: "486 homes", image: "/img/banner/cities/BUSAN.webp" },
  { name: "Jeju", count: "213 homes", image: "/img/banner/cities/JEJU.webp" },
  { name: "Incheon", count: "328 homes", image: "/img/banner/cities/INCHEON.webp" },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}>
      <path d="M20.8 4.9a5.4 5.4 0 0 0-7.7 0l-1.1 1.1-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.3 1.1-1.1a5.4 5.4 0 0 0 0-7.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const [city, setCity] = useState("Any city");
  const [homeType, setHomeType] = useState("Any home type");
  const [saved, setSaved] = useState<number[]>([]);
  const [searched, setSearched] = useState(false);

  const visibleListings = useMemo(() => listings.filter((listing) => {
    const matchesCity = city === "Any city" || listing.location.toLowerCase().includes(city.toLowerCase());
    const matchesType = homeType === "Any home type" || listing.type === homeType;
    return matchesCity && matchesType;
  }), [city, homeType]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    document.getElementById("homes")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleSaved(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function searchCity(name: string) {
    setCity(name);
    setSearched(true);
    document.getElementById("homes")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main>
      <div className="topline">
        <span>Moving to Korea?</span>
        <a href="#how-it-works">Your first-home guide is here <ArrowIcon /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Nestar home">
          <img src="/img/logo/logoText.svg" alt="" width="40" height="40" />
          <span>NESTAR</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#homes">Find a home</a>
          <a href="#cities">Explore cities</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <button className="language-button" type="button" aria-label="Language: English">
            <img src="/img/flag/langen.png" alt="" /> EN <span className="chevron">⌄</span>
          </button>
          <a className="sign-in" href="#contact">Sign in</a>
          <a className="header-cta" href="#contact">List your home <ArrowIcon /></a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content page-width">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> FIND YOUR PLACE IN KOREA</div>
          <h1>A home that feels<br />like <em>your own.</em></h1>
          <p className="hero-copy">Thoughtful homes, local people, and a smoother way to settle into life in Korea.</p>
          <a className="hero-link" href="#homes">Explore available homes <ArrowIcon /></a>
          <div className="hero-note"><span className="note-stars">★★★★★</span><span><b>4.9 / 5</b> from 2,400+ happy movers</span></div>
        </div>
        <div className="hero-side-note"><span>01 — 04</span><i /> CURATED FOR YOUR NEXT CHAPTER</div>

        <form className="search-panel page-width" onSubmit={handleSearch}>
          <label className="search-field location-field">
            <span className="field-icon pin-icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.7"/></svg></span>
            <span className="field-copy"><span className="field-label">WHERE TO?</span><select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Choose a city"><option>Any city</option><option>Seoul</option><option>Busan</option><option>Jeju</option><option>Incheon</option></select></span>
          </label>
          <span className="search-divider" />
          <label className="search-field type-field">
            <span className="field-icon home-icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg></span>
            <span className="field-copy"><span className="field-label">THE RIGHT FIT</span><select value={homeType} onChange={(event) => setHomeType(event.target.value)} aria-label="Choose a home type"><option>Any home type</option><option>Apartment</option><option>Villa</option><option>House</option></select></span>
          </label>
          <button className="search-button" type="submit"><span className="search-glass"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></span> Find my home <ArrowIcon /></button>
        </form>
      </section>

      <section className="trust-strip page-width" aria-label="Nestar at a glance">
        <p>MADE FOR LIFE IN KOREA</p>
        <div className="trust-item"><strong>2,400<span>+</span></strong><small>people found home</small></div>
        <div className="trust-item"><strong>18<span>k</span></strong><small>homes explored</small></div>
        <div className="trust-item"><strong>12</strong><small>cities and counting</small></div>
        <div className="trust-assurance"><span className="assurance-mark">✳</span><span>Here for every<br />step of the move.</span></div>
      </section>

      <section className="section homes-section" id="homes">
        <div className="page-width">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> A GOOD PLACE TO START</div><h2>{searched ? "Homes picked for you." : "A few places to fall for."}</h2><p>Real homes, clear details, and a local team ready to help you feel at home.</p></div>
            <a className="text-link" href="#cities">See all homes <ArrowIcon /></a>
          </div>
          <div className="filter-row" aria-label="Home type filters">
            {["Any home type", "Apartment", "Villa", "House"].map((item) => <button key={item} type="button" className={homeType === item ? "filter-chip active" : "filter-chip"} onClick={() => { setHomeType(item); setSearched(true); }}>{item === "Any home type" ? "All homes" : item}</button>)}
            <span className="results-note">{visibleListings.length} homes to explore</span>
          </div>
          {visibleListings.length ? <div className="listing-grid">{visibleListings.map((listing) => <article className="listing-card" key={listing.id}>
            <div className="listing-photo"><img src={listing.image} alt={`${listing.type} in ${listing.location}`} /><span className="listing-badge">{listing.badge}</span><button className={saved.includes(listing.id) ? "save-button saved" : "save-button"} type="button" aria-label={saved.includes(listing.id) ? `Remove ${listing.title} from saved homes` : `Save ${listing.title}`} onClick={() => toggleSaved(listing.id)}><HeartIcon filled={saved.includes(listing.id)} /></button></div>
            <div className="listing-info"><div className="listing-location"><span className="tiny-pin">⌖</span> {listing.location}</div><h3>{listing.title}</h3><p className="listing-details">{listing.details}</p><div className="listing-price"><strong>{listing.price}<small> / month</small></strong><span>{listing.deposit}</span></div></div>
          </article>)}</div> : <div className="empty-state"><span>⌂</span><h3>We’re still finding homes in {city}.</h3><p>Try another city or view every home we have right now.</p><button type="button" className="outline-button" onClick={() => { setCity("Any city"); setHomeType("Any home type"); }}>Show all homes</button></div>}
        </div>
      </section>

      <section className="section cities-section" id="cities">
        <div className="page-width">
          <div className="section-heading cities-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> FIND YOUR KIND OF CITY</div><h2>Where life takes you.</h2><p>From late-night Seoul to slow mornings by the sea.</p></div><div className="city-arrows"><button aria-label="Previous cities" type="button" onClick={() => document.getElementById("city-grid")?.scrollBy({ left: -320, behavior: "smooth" })}>←</button><button aria-label="Next cities" type="button" onClick={() => document.getElementById("city-grid")?.scrollBy({ left: 320, behavior: "smooth" })}>→</button></div></div>
          <div className="city-grid" id="city-grid">{cities.map((item, index) => <button type="button" className={`city-card city-card-${index + 1}`} key={item.name} onClick={() => searchCity(item.name)}><img src={item.image} alt={`${item.name}, South Korea`} /><span className="city-gradient" /><span className="city-number">0{index + 1}</span><span className="city-info"><strong>{item.name}</strong><small>{item.count}</small></span><span className="city-arrow"><ArrowIcon diagonal /></span></button>)}</div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-photo"><img src="/img/banner/agents.webp" alt="A welcoming neighborhood in Korea at dusk" /><div className="photo-caption"><span>NEIGHBORHOOD NOTES</span><strong>Good homes make<br />good beginnings.</strong></div></div>
        <div className="how-copy"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR MOVE, MADE EASIER</div><h2>More than a key.<br /><em>A real welcome.</em></h2><p>Moving somewhere new comes with a hundred little questions. We pair you with people who know the neighborhood and stay close from your first search to move-in day.</p><div className="steps"><div className="step"><span>01</span><div><strong>Tell us what feels like home</strong><small>Your budget, your plans, the little things that matter.</small></div></div><div className="step"><span>02</span><div><strong>Meet your local match</strong><small>A Nestar guide helps you see the right places.</small></div></div><div className="step"><span>03</span><div><strong>Settle in with confidence</strong><small>Clear next steps, even after you get the keys.</small></div></div></div><a className="dark-button" href="#contact">How Nestar works <ArrowIcon /></a></div>
      </section>

      <section className="community-section page-width" id="contact">
        <div className="community-copy"><div className="eyebrow"><span className="eyebrow-dot" /> GOOD PEOPLE, GOOD PLACES</div><h2>Find your people<br />along the way.</h2><p>Meet local guides and fellow movers who know what it takes to make a new city feel familiar.</p><a className="dark-button" href="mailto:hello@nestar.kr">Meet the Nestar community <ArrowIcon /></a></div>
        <div className="community-art"><img className="community-building" src="/img/banner/properties.png" alt="Modern homes in the Nestar community" /><div className="community-person"><img src="/img/profile/agent.png" alt="Nestar local home guide" /><span><b>Jina Park</b><small>Your Seoul home guide</small><i>● Available today</i></span><span className="person-arrow"><ArrowIcon diagonal /></span></div><div className="community-tag">LOCAL KNOWLEDGE<br /><b>RIGHT AROUND THE CORNER</b></div></div>
      </section>

      <section className="closing-banner"><div className="closing-inner page-width"><div><div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div><h2>Let’s find the place<br />you’ll call yours.</h2></div><a className="light-button" href="#top">Start exploring <ArrowIcon /></a><span className="closing-spark">✳</span></div></section>

      <footer className="site-footer page-width">
        <div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><img src="/img/logo/logoText.svg" alt="" width="40" height="40" /><span>NESTAR</span></a><p>A thoughtful way to find<br />your place in Korea.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#homes">Find a home</a><a href="#cities">Browse cities</a><a href="#how-it-works">How it works</a></div><div><strong>Say hello</strong><a href="mailto:hello@nestar.kr">hello@nestar.kr</a><a href="#contact">Join our community</a><a href="#contact">List your home</a></div></div></div>
        <div className="footer-bottom"><span>© 2025 Nestar. Made with care in Korea.</span><div><a href="#contact">Privacy</a><a href="#contact">Terms</a><a href="#top" aria-label="Back to top">Back to top ↑</a></div></div>
      </footer>
    </main>
  );
}
