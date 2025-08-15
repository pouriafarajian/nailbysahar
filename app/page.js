// app/page.js
"use client";
import { useEffect, useMemo, useState } from "react";
import { BRAND, T } from "@/components/brand";

export default function Home() {
  const [lang, setLang] = useState("en");
  const t = useMemo(() => T[lang], [lang]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return (
    <main>
      <header className="header">
        <div className="container header-in">
          <a className="brand" href="#top">{BRAND.name}</a>
          <nav className="nav">
            <a href="#services">{t.nav.services}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div style={{display:"flex", gap:8}}>
            <button className="btn" onClick={() => setLang(lang === "en" ? "nl" : "en")}>{t.hero.switch}</button>
            <a className="btn btn-primary" href="#booking">{t.nav.book}</a>
          </div>
        </div>
      </header>

      <section className="hero container">
        <div className="grid2">
          <div>
            <h1>{t.hero.title}</h1>
            <p className="muted" style={{marginTop:8}}>{t.hero.subtitle}</p>
            <p className="muted" style={{marginTop:8,fontSize:12}}>{t.hero.addressLine(BRAND.address, BRAND.phone)}</p>
          </div>
          <div style={{border:"1px solid var(--border)", borderRadius:16, overflow:"hidden"}}>
            <img src="https://images.unsplash.com/photo-1610992015734-13be9f7d6261?q=80&w=1400&auto=format&fit=crop" alt="Nails" />
          </div>
        </div>
      </section>

      <section id="booking" className="container" aria-label={t.booking.title}>
        <div className="booking-wrap">
          <div className="booking-card">
            <iframe
              title="booking"
              src={BRAND.bookingUrl}
              style={{width:"100%", height:"100%", border:"none"}}
            />
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <h2 style={{margin:"0 0 12px"}}>{t.services.title}</h2>
          <ul className="muted" style={{margin:0, paddingLeft:18}}>
            {t.services.items.map((x,i)=>(<li key={i}>{x}</li>))}
          </ul>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="container">
          <h2 style={{margin:"0 0 12px"}}>{t.pricing.title}</h2>
          <table className="table">
            <tbody>
              {t.pricing.rows.map((row, i)=>(
                <tr key={i}>
                  <td>{row[0]}</td>
                  <td style={{textAlign:"right", fontWeight:600}}>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2 style={{margin:"0 0 12px"}}>{t.about.title}</h2>
          <p className="muted" style={{margin:0}}>{t.about.text}</p>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <h2 style={{margin:"0 0 12px"}}>{t.contact.title}</h2>
          <p className="muted" style={{margin:0}}>{t.contact.address}: {BRAND.address}</p>
          <p className="muted" style={{margin:0}}>{t.contact.phone}: {BRAND.phone}</p>
          <p className="muted" style={{margin:0}}>{t.contact.insta}: <a href={BRAND.instagram} target="_blank" rel="noreferrer">@nailbysahar</a></p>
        </div>
      </section>

      <footer>
        <div className="container" style={{display:"flex",justifyContent:"space-between"}}>
          <div className="muted">© {new Date().getFullYear()} {BRAND.name}</div>
          <div className="muted" style={{display:"flex",gap:12}}>
            <a href="#privacy">{T[lang].footer.privacy}</a>
            <a href="#terms">{T[lang].footer.terms}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
