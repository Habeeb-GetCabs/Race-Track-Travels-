import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Phone, MessageCircle, MapPin, ShieldCheck, Clock3, CarFront, Plane, Mountain, Route, Star, Check, ChevronRight } from 'lucide-react';
import { BookingSection, type BookingPrefill } from './components/BookingSection';
import { Footer } from './components/Footer';
import { type Destination, type TripTypeOption, type VehicleOption, FLEET_VEHICLES, POPULAR_DESTINATIONS, TRAVEL_SERVICES, SITE_CONFIG } from './data/siteContent';

const photo = {
  hero: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2200&q=88',
  road: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=85',
  city: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85',
  ooty: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=85',
  hills: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
  tea: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=1200&q=85',
};
const wa = SITE_CONFIG.whatsappBaseUrl;
const nav = [{label:'Our story',href:'#about'},{label:'Our fleet',href:'#fleet'},{label:'Experiences',href:'#services'},{label:'Destinations',href:'#destinations'}];

export default function App() {
  const [bookingPrefill,setBookingPrefill]=useState<BookingPrefill|null>(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const scrollBooking=()=>document.getElementById('booking')?.scrollIntoView({behavior:'smooth'});
  const chooseVehicle=(vehicle:VehicleOption)=>{setBookingPrefill({vehiclePreference:vehicle,nonce:Date.now()});scrollBooking();};
  const chooseService=(tripType:TripTypeOption)=>{setBookingPrefill({tripType,nonce:Date.now()});scrollBooking();};
  const chooseDestination=(destination:Destination)=>{setBookingPrefill({pickupLocation:'Coimbatore',dropLocation:destination.name,tripType:destination.suggestedTripType,nonce:Date.now()});scrollBooking();};
  return <div className="site-shell">
    <div className="topline"><span>COIMBATORE TAXI & TRAVEL SERVICES</span><span>COIMBATORE · TAMIL NADU</span><a href={SITE_CONFIG.telHref}><Phone size={13}/> {SITE_CONFIG.phoneDisplay}</a></div>
    <header className="site-header">
      <a href="#" className="brand-lockup" aria-label="Race Track Travels home"><span className="brand-mark brand-mark-rpt">RPT<span>✦</span></span><span className="brand-name">RACE TRACK <b>TRAVELS</b><small>YOUR RIDE. YOUR ROUTE.</small></span></a>
      <nav className="desktop-nav">{nav.map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      <button className="header-cta" onClick={scrollBooking}>Book a taxi <ArrowUpRight size={16}/></button>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>
    {menuOpen&&<nav className="mobile-nav">{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setMenuOpen(false)}>{n.label}</a>)}<details className="mobile-policy-menu"><summary>Policies <span>＋</span></summary><div className="mobile-policy-links"><a href="#policies">Terms &amp; Conditions</a><a href="#policies">Cancellation Policy</a><a href="#policies">Refund Policy</a><a href="#policies">Privacy Policy</a><a href="#policies">Payment Policy</a><a href="#policies">Cookie Policy</a><a href="#policies">Contact &amp; Grievance Policy</a></div></details><button onClick={()=>{setMenuOpen(false);scrollBooking();}}>Plan your journey</button></nav>}
    <main>
      <section className="hero" style={{backgroundImage:'linear-gradient(90deg,rgba(5,7,8,.91) 0%,rgba(5,7,8,.68) 43%,rgba(5,7,8,.12) 100%),linear-gradient(0deg,rgba(5,7,8,.55),transparent 38%),url('+photo.hero+')'}}>
        <div className="hero-content"><div className="eyebrow"><span/> COIMBATORE'S TRUSTED TAXI SERVICE</div><h1>Your journey.<br/><em>Made comfortable.</em></h1><p>Reliable local rides, outstation trips and sightseeing tours from Coimbatore. Travel comfortably with Race Track Travels.</p><div className="hero-actions"><a className="button-gold" href={SITE_CONFIG.telHref}><Phone size={17}/> {SITE_CONFIG.phoneDisplay}</a><a className="button-quiet" href={SITE_CONFIG.telHref}><Phone size={16}/> Call Race Track Travels</a></div><div className="hero-foot"><span><MapPin size={14}/> BASED IN COIMBATORE</span><span>LOCAL · OUTSTATION · EXPERIENCES</span></div></div>
        <div className="hero-index"><span>01</span><i/> LOCAL · OUTSTATION · AIRPORT</div>
      </section>
      <section className="trust-strip"><div><span className="trust-icon"><ShieldCheck/></span><p><b>Travel with confidence</b><small>Experienced, courteous drivers</small></p></div><div><span className="trust-icon"><CarFront/></span><p><b>Comfort in every class</b><small>Sedans and spacious family vehicles</small></p></div><div><span className="trust-icon"><Clock3/></span><p><b>On-time pickup coordination</b><small>Pickups planned around you</small></p></div><div><span className="trust-icon"><MessageCircle/></span><p><b>Easy call and WhatsApp booking</b><small>Direct booking by call or WhatsApp</small></p></div></section>
      <section className="intro-section section-pad" id="about"><div className="section-kicker">01 / THE DIFFERENCE</div><div className="intro-grid"><div><h2>Your local travel partner.<br/><em>From pickup to drop-off.</em></h2></div><div className="intro-copy"><p className="lead">A good taxi service makes every trip simpler. From a short city ride to a long-distance journey, we're here to help.</p><p>Choose Race Track Travels for local taxi bookings, airport transfers, one-way drops, outstation travel and family tours from Coimbatore.</p><a className="text-link" href="#services">Discover how we travel <ArrowUpRight size={16}/></a></div></div></section>
      <section className="fleet-section section-pad" id="fleet"><div className="section-heading"><div><div className="section-kicker">02 / THE FLEET</div><h2>Choose your <em>comfort.</em></h2></div><p>A vehicle for every kind of journey.<br/>Always with your comfort in mind.</p></div><div className="fleet-grid">{FLEET_VEHICLES.map((v,i)=><article className="fleet-card" key={v.id}><div className="fleet-photo"><img src={v.image} alt={v.imageAlt} loading="lazy"/><span className="fleet-number">0{i+1}</span></div><div className="fleet-info"><div className="fleet-category">{v.category}</div><h3>{v.name}</h3><p>{v.summary}</p><div className="fleet-meta"><span><CarFront size={14}/>{v.passengers}</span><span>{v.luggage}</span></div><button className="text-link" onClick={()=>chooseVehicle(v.name)}>Enquire about this vehicle <ArrowUpRight size={15}/></button></div></article>)}</div></section>
      <section className="statement-band" style={{backgroundImage:'linear-gradient(90deg,rgba(8,10,10,.91),rgba(8,10,10,.48)),url('+photo.road+')'}}><div className="section-kicker">THE ROAD IS YOURS</div><h2>Ready for your next<br/><em>road trip?</em></h2><p>Explore hill stations, family destinations and popular places around South India.</p><button className="button-outline" onClick={()=>chooseService('Holiday & Sightseeing Tour')}>Explore tour packages <ArrowUpRight size={16}/></button></section>
      <section className="services-section section-pad" id="services"><div className="section-heading"><div><div className="section-kicker">03 / HOW WE HELP</div><h2>Taxi services for <em>every journey.</em></h2></div><p>Local rides, airport transfers<br/>and outstation trips.</p></div><div className="services-grid">{TRAVEL_SERVICES.map((s,i)=>{const Icon=[Route,CarFront,ArrowRight,Clock3,Plane,Mountain,Star][i];return <button className="service-card" key={s.number} onClick={()=>chooseService(s.tripType)}><span className="service-top"><span>{s.number}</span><Icon size={22}/></span><h3>{s.title}</h3><p>{s.description}</p><span className="service-detail">{s.detail}</span><span className="service-arrow"><ArrowUpRight size={18}/></span></button>})}</div></section>
      <section className="destinations-section section-pad" id="destinations"><div className="section-heading"><div><div className="section-kicker">04 / FIND YOUR SOMEWHERE</div><h2>South India, <em>closer.</em></h2></div><p>From cool mountain air to vibrant city streets,<br/>let the journey be part of the story.</p></div><div className="destination-grid destination-grid-six">{[
          {name:'Ooty & Coonoor',region:'THE NILGIRIS',image:'/ooty-coonoor.webp',destination:POPULAR_DESTINATIONS[0]},
          {name:'Munnar',region:'KERALA',image:'/munnar.webp',destination:POPULAR_DESTINATIONS[2]},
          {name:'Kodaikanal',region:'TAMIL NADU',image:'/kodaikanal.webp',destination:POPULAR_DESTINATIONS[1]},
          {name:'Adiyogi · Isha',region:'COIMBATORE',image:'/adiyogi-isha.webp',destination:POPULAR_DESTINATIONS[4]},
          {name:'Madurai',region:'TAMIL NADU',image:'/madurai.webp',destination:POPULAR_DESTINATIONS[6]},
          {name:'Rameswaram',region:'RAMANATHAPURAM',image:'/rameswaram.webp',destination:{name:'Rameswaram',region:'Ramanathapuram, Tamil Nadu',approxDistance:'~230 km',category:'Temple & Coastal',suggestedTripType:'Holiday & Sightseeing Tour' as TripTypeOption}},
        ].map((d,i)=><button className={'destination-card'+(i===0?' destination-large':'')} key={d.name} onClick={()=>chooseDestination(d.destination)} style={{backgroundImage:'linear-gradient(0deg,rgba(0,0,0,.78),rgba(0,0,0,.04) 72%),url('+d.image+')'}}><span>{d.region}</span><b>{d.name}</b><i>Explore destination <ArrowUpRight size={16}/></i></button>)}</div><div className="more-destinations"><span>ALSO WITHIN REACH</span>{POPULAR_DESTINATIONS.filter(d=>!['Ooty & Coonoor','Kodaikanal','Munnar','Isha Yoga Center (Adiyogi)','Madurai'].includes(d.name)).map(d=><button key={d.name} onClick={()=>chooseDestination(d)}>{d.name} <ArrowUpRight size={13}/></button>)}</div></section>
      <section className="booking-callout"><div><div className="section-kicker">05 / LET'S GET YOU THERE</div><h2>Need a taxi?<br/><em>Let's get you there.</em></h2><p>Share your pickup, destination and travel date. We'll help with your booking.</p></div><div className="booking-actions"><button className="button-gold" onClick={scrollBooking}>Request a journey <ArrowUpRight size={17}/></button><a href={wa+'?text='+encodeURIComponent('Hello Race Track Travels, I would like to enquire about a trip.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp</a><a href={SITE_CONFIG.telHref}><Phone size={16}/> {SITE_CONFIG.phoneDisplay}</a></div></section>
      <section id="booking" className="booking-section-wrap"><div className="booking-heading"><div className="section-kicker">QUICK & EASY TAXI BOOKING</div><h2>Where would you like to <em>go?</em></h2><p>Send us your travel details. We will get back to you with a tailored quotation.</p></div><BookingSection prefill={bookingPrefill}/></section>
    </main>
    <Footer/>
    <a className="mobile-bottom-cta" href={SITE_CONFIG.telHref}><Phone size={19}/> Call {SITE_CONFIG.phoneDisplay}</a>
    <a className="floating-whatsapp" href={wa+'?text='+encodeURIComponent('Hello Race Track Travels, I would like to enquire about a trip.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/><span>WhatsApp us</span></a>
  </div>;
}