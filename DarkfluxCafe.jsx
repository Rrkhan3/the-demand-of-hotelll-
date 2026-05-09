import { useState, useEffect, useRef } from "react";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#E8C97A";
const DARK = "#0A0A0A";
const DARK2 = "#111111";
const DARK3 = "#1A1A1A";
const DARK4 = "#222222";

const menuCategories = [
  {
    id: "biryani",
    label: "Biryani",
    emoji: "🍛",
    img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80",
    items: [
      { name: "Chicken Biryani", price: "Rs. 320", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
      { name: "Mutton Biryani", price: "Rs. 420", img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=200&q=80" },
      { name: "Veg Biryani", price: "Rs. 240", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&q=80" },
    ],
  },
  {
    id: "friedrice",
    label: "Fried Rice",
    emoji: "🍚",
    img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
    items: [
      { name: "Chicken Fried Rice", price: "Rs. 280", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&q=80" },
      { name: "Egg Fried Rice", price: "Rs. 220", img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=200&q=80" },
      { name: "Veg Fried Rice", price: "Rs. 200", img: "https://images.unsplash.com/photo-1536304993881-ff86e0c9b974?w=200&q=80" },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    emoji: "🍕",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    items: [
      { name: "Margherita Pizza", price: "Rs. 380", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80" },
      { name: "BBQ Chicken Pizza", price: "Rs. 480", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80" },
      { name: "Veggie Supreme", price: "Rs. 420", img: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=200&q=80" },
    ],
  },
  {
    id: "burger",
    label: "Burger / Sandwich",
    emoji: "🍔",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    items: [
      { name: "Classic Beef Burger", price: "Rs. 340", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80" },
      { name: "Chicken Sandwich", price: "Rs. 280", img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=200&q=80" },
      { name: "Veg Burger", price: "Rs. 240", img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=200&q=80" },
    ],
  },
  {
    id: "thakali",
    label: "Nepali Thakali Set",
    emoji: "🍱",
    img: "https://images.unsplash.com/photo-1645177628172-a5f49e0b21de?w=400&q=80",
    items: [
      { name: "Full Thakali Set", price: "Rs. 450", img: "https://images.unsplash.com/photo-1645177628172-a5f49e0b21de?w=200&q=80" },
      { name: "Half Thakali Set", price: "Rs. 280", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80" },
      { name: "Special Thakali", price: "Rs. 550", img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=200&q=80" },
    ],
  },
  {
    id: "sadheko",
    label: "Saadheko Items",
    emoji: "🥗",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
    items: [
      { name: "Aalu Saadheko", price: "Rs. 120", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80" },
      { name: "Bhatmas Saadheko", price: "Rs. 130", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&q=80" },
      { name: "Sukuti Saadheko", price: "Rs. 200", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
    ],
  },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80", span: "tall" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", span: "normal" },
  { src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80", span: "normal" },
  { src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80", span: "wide" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", span: "normal" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", span: "tall" },
];

const demoRatings = [5, 4, 5, 3, 5, 4, 5, 4];
const avgDemo = +(demoRatings.reduce((a, b) => a + b, 0) / demoRatings.length).toFixed(1);

export default function DarkfluxCafe() {
  const [loaded, setLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [userRating, setUserRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [allRatings, setAllRatings] = useState(demoRatings);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleParallax = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
    };
    window.addEventListener("scroll", handleParallax);
    return () => window.removeEventListener("scroll", handleParallax);
  }, []);

  const avgRating = +(allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1);

  const handleRatingSubmit = () => {
    if (userRating === 0) return;
    setAllRatings([...allRatings, userRating]);
    setSubmitted(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const filteredCategories =
    activeCategory === "all"
      ? menuCategories
      : menuCategories.filter((c) => c.id === activeCategory);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.message) setContactSent(true);
  };

  if (!loaded) {
    return (
      <div style={{
        minHeight: "100vh", background: DARK, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "'Playfair Display', Georgia, serif",
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap');
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse { 0%,100% { opacity:0.3; transform:scale(0.95); } 50% { opacity:1; transform:scale(1.05); } }
        `}</style>
        <div style={{ position: "relative", marginBottom: 32 }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            border: `3px solid ${DARK3}`,
            borderTop: `3px solid ${GOLD}`,
            animation: "spin 1.2s linear infinite",
          }} />
        </div>
        <div style={{ color: GOLD, fontSize: 28, fontWeight: 700, letterSpacing: 6 }}>DARKFLUX</div>
        <div style={{ color: "#555", fontSize: 12, letterSpacing: 8, marginTop: 6 }}>CAFÉ</div>
      </div>
    );
  }

  return (
    <div style={{ background: DARK, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", color: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${DARK}; }
        ::-webkit-scrollbar-thumb { background: ${GOLD}; border-radius: 3px; }

        .nav-link {
          color: #aaa; text-decoration: none; font-size: 13px;
          letter-spacing: 2px; text-transform: uppercase; font-weight: 400;
          transition: color 0.3s; cursor: pointer; padding: 4px 0;
          position: relative;
        }
        .nav-link::after {
          content: ''; position: absolute; left: 0; bottom: -2px;
          width: 0; height: 1px; background: ${GOLD}; transition: width 0.3s;
        }
        .nav-link:hover { color: ${GOLD}; }
        .nav-link:hover::after { width: 100%; }

        .cta-btn {
          background: transparent; border: 1.5px solid ${GOLD};
          color: ${GOLD}; padding: 14px 38px; font-size: 12px;
          letter-spacing: 3px; text-transform: uppercase; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-weight: 500;
          transition: all 0.4s; position: relative; overflow: hidden;
        }
        .cta-btn::before {
          content: ''; position: absolute; left: -100%; top: 0;
          width: 100%; height: 100%; background: ${GOLD};
          transition: left 0.4s; z-index: 0;
        }
        .cta-btn:hover::before { left: 0; }
        .cta-btn:hover { color: ${DARK}; }
        .cta-btn span { position: relative; z-index: 1; }

        .cat-btn {
          background: transparent; border: 1px solid #333;
          color: #888; padding: 9px 20px; font-size: 11px;
          letter-spacing: 2px; text-transform: uppercase; cursor: pointer;
          font-family: 'DM Sans', sans-serif; transition: all 0.3s;
          border-radius: 2px;
        }
        .cat-btn:hover, .cat-btn.active {
          border-color: ${GOLD}; color: ${GOLD};
          background: rgba(201,168,76,0.06);
        }

        .menu-card {
          background: ${DARK3}; border: 1px solid #222;
          border-radius: 4px; overflow: hidden;
          transition: transform 0.4s, border-color 0.4s, box-shadow 0.4s;
          display: flex; align-items: center; gap: 0;
        }
        .menu-card:hover {
          transform: translateY(-4px);
          border-color: ${GOLD}33;
          box-shadow: 0 20px 60px rgba(201,168,76,0.08);
        }
        .menu-card img {
          width: 100px; height: 90px; object-fit: cover;
          flex-shrink: 0; transition: transform 0.5s;
        }
        .menu-card:hover img { transform: scale(1.05); }

        .gallery-item {
          overflow: hidden; border-radius: 4px; cursor: pointer;
          position: relative;
        }
        .gallery-item img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.6s ease, filter 0.4s;
          display: block;
        }
        .gallery-item:hover img {
          transform: scale(1.08);
          filter: brightness(1.1);
        }
        .gallery-item::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%);
          opacity: 0; transition: opacity 0.4s;
        }
        .gallery-item:hover::after { opacity: 1; }

        .star-btn {
          background: none; border: none; cursor: pointer;
          font-size: 32px; transition: transform 0.2s;
          padding: 2px;
        }
        .star-btn:hover { transform: scale(1.2); }

        .input-field {
          background: ${DARK3}; border: 1px solid #2a2a2a;
          color: #fff; padding: 14px 18px; font-size: 14px;
          font-family: 'DM Sans', sans-serif; outline: none;
          transition: border-color 0.3s; width: 100%; border-radius: 2px;
        }
        .input-field:focus { border-color: ${GOLD}66; }
        .input-field::placeholder { color: #555; }

        .section-enter {
          opacity: 0; transform: translateY(30px);
          animation: sectionIn 0.8s forwards;
        }
        @keyframes sectionIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .social-icon {
          width: 40px; height: 40px; border: 1px solid #333; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: #888; text-decoration: none; font-size: 16px;
          transition: border-color 0.3s, color 0.3s, transform 0.3s;
        }
        .social-icon:hover {
          border-color: ${GOLD}; color: ${GOLD}; transform: translateY(-3px);
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(42px, 8vw, 88px);
          font-weight: 900; line-height: 1.05;
          letter-spacing: -1px;
        }
        .hero-sub {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(18px, 3vw, 26px);
          font-weight: 300; letter-spacing: 3px; font-style: italic;
        }

        .section-label {
          font-size: 11px; letter-spacing: 4px; text-transform: uppercase;
          color: ${GOLD}; font-weight: 500; margin-bottom: 12px;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 5vw, 50px);
          font-weight: 700; line-height: 1.15;
        }
        .gold-line {
          width: 60px; height: 1px; background: ${GOLD};
          margin: 24px auto;
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-grid { flex-direction: column !important; }
          .about-grid { flex-direction: column !important; }
          .menu-card img { width: 80px; height: 75px; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-nav { display: none !important; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: navScrolled ? "14px 5vw" : "22px 5vw",
        background: navScrolled ? `${DARK}ee` : "transparent",
        backdropFilter: navScrolled ? "blur(20px)" : "none",
        borderBottom: navScrolled ? `1px solid #1e1e1e` : "none",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.4s",
      }}>
        <div onClick={() => scrollTo("hero")} style={{ cursor: "pointer" }}>
          <div style={{ color: GOLD, fontSize: 20, fontFamily: "'Playfair Display', serif", fontWeight: 900, letterSpacing: 4 }}>
            DARKFLUX
          </div>
          <div style={{ color: "#444", fontSize: 9, letterSpacing: 6, marginTop: 2 }}>C A F É</div>
        </div>

        <div className="desktop-nav" style={{ display: "flex", gap: 36 }}>
          {["menu", "about", "gallery", "ratings", "contact"].map((s) => (
            <span key={s} className="nav-link" onClick={() => scrollTo(s)}>
              {s === "ratings" ? "Rate Us" : s}
            </span>
          ))}
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 4 }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: 24, height: 1.5,
              background: mobileMenuOpen && i === 1 ? "transparent" : GOLD,
              transition: "all 0.3s",
              transform: mobileMenuOpen && i === 0 ? "translateY(6.5px) rotate(45deg)" :
                mobileMenuOpen && i === 2 ? "translateY(-6.5px) rotate(-45deg)" : "none",
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="mobile-nav" style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: `${DARK}f8`, zIndex: 99, display: "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40,
        }}>
          {["menu", "about", "gallery", "ratings", "contact"].map((s) => (
            <span key={s} onClick={() => scrollTo(s)} style={{
              color: "#aaa", fontSize: 22, fontFamily: "'Playfair Display', serif",
              letterSpacing: 4, cursor: "pointer", textTransform: "capitalize",
            }}>{s === "ratings" ? "Rate Us" : s}</span>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div ref={parallaxRef} style={{
          position: "absolute", inset: "-20%",
          backgroundImage: "url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=90)",
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "brightness(0.22) saturate(0.6)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(135deg, ${DARK}cc 0%, transparent 50%, ${DARK}99 100%)`,
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
          background: `linear-gradient(to top, ${DARK}, transparent)`,
        }} />

        <div style={{ position: "relative", padding: "0 8vw", maxWidth: 900 }}>
          <div style={{ color: GOLD, fontSize: 11, letterSpacing: 5, textTransform: "uppercase", marginBottom: 28, opacity: 0.8 }}>
            ✦ Est. 2024 · Kathmandu ✦
          </div>
          <h1 className="hero-title" style={{ color: "#fff", marginBottom: 24 }}>
            Welcome to<br />
            <span style={{ color: GOLD }}>DARKFLUX</span><br />
            <span style={{ fontStyle: "italic", fontWeight: 400, color: "#ddd" }}>Café</span>
          </h1>
          <p className="hero-sub" style={{ color: "#bbb", marginBottom: 48 }}>
            Experience taste like never before
          </p>
          <button className="cta-btn" onClick={() => scrollTo("menu")}>
            <span>Explore Menu</span>
          </button>
        </div>

        <div style={{
          position: "absolute", bottom: 36, right: "8vw",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}>
          <div style={{ width: 1, height: 60, background: `linear-gradient(to bottom, transparent, ${GOLD})` }} />
          <div style={{ color: "#555", fontSize: 9, letterSpacing: 4, textTransform: "uppercase", writingMode: "vertical-rl" }}>
            scroll down
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" style={{ padding: "100px 6vw" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Our Specialties</div>
          <h2 className="section-title">The Menu</h2>
          <div className="gold-line" />
          <p style={{ color: "#666", maxWidth: 500, margin: "0 auto", fontSize: 14, lineHeight: 1.8 }}>
            Crafted with passion, served with elegance. Every dish tells a story.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 10,
          justifyContent: "center", marginBottom: 56,
        }}>
          <button className={`cat-btn ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => setActiveCategory("all")}>All</button>
          {menuCategories.map((c) => (
            <button key={c.id}
              className={`cat-btn ${activeCategory === c.id ? "active" : ""}`}
              onClick={() => setActiveCategory(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        {filteredCategories.map((cat) => (
          <div key={cat.id} style={{ marginBottom: 60 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
              <div style={{
                width: 50, height: 50, borderRadius: "50%",
                background: `${GOLD}15`, border: `1px solid ${GOLD}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22,
              }}>{cat.emoji}</div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: "#fff" }}>
                  {cat.label}
                </h3>
                <div style={{ width: 40, height: 1, background: GOLD, marginTop: 8 }} />
              </div>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 16,
            }}>
              {cat.items.map((item, i) => (
                <div key={i} className="menu-card">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <div style={{ padding: "16px 20px", flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 500, color: "#e8e8e8", marginBottom: 8 }}>
                      {item.name}
                    </div>
                    <div style={{ color: GOLD, fontSize: 15, fontWeight: 500 }}>{item.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "100px 6vw", background: DARK2 }}>
        <div className="about-grid" style={{ display: "flex", gap: "6vw", alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div className="section-label">Our Story</div>
            <h2 className="section-title" style={{ marginBottom: 32 }}>
              More Than Just<br />
              <span style={{ color: GOLD, fontStyle: "italic" }}>a Café</span>
            </h2>
            <div style={{ width: 50, height: 1, background: GOLD, marginBottom: 28 }} />
            <p style={{ color: "#888", lineHeight: 2, fontSize: 14, marginBottom: 20 }}>
              DARKFLUX Café was born from a singular vision — to create a space where culinary artistry meets atmospheric sophistication. Nestled in the heart of Kathmandu, we blend Nepali soul with global flavors.
            </p>
            <p style={{ color: "#888", lineHeight: 2, fontSize: 14, marginBottom: 36 }}>
              Whether you're here for a quiet meal, a lively gathering, or simply to escape the city's pace — DARKFLUX is your sanctuary of taste and tranquility.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "📧", label: "Email", val: "ramitbc0942@gmail.com" },
                { icon: "📞", label: "Phone", val: "9707136887" },
                { icon: "📍", label: "Location", val: "Kathmandu, Nepal" },
              ].map((info, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{
                    width: 44, height: 44, background: `${GOLD}12`,
                    border: `1px solid ${GOLD}33`, borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, flexShrink: 0,
                  }}>{info.icon}</div>
                  <div>
                    <div style={{ color: "#555", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>{info.label}</div>
                    <div style={{ color: "#ccc", fontSize: 14, marginTop: 2 }}>{info.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, minWidth: 280, position: "relative" }}>
            <div style={{
              position: "absolute", top: -20, left: -20,
              width: 200, height: 200, border: `1px solid ${GOLD}22`,
              borderRadius: 2, pointerEvents: "none",
            }} />
            <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700&q=80"
              alt="Cafe interior" style={{ width: "100%", borderRadius: 4, display: "block", filter: "brightness(0.9)" }} />
            <div style={{
              position: "absolute", bottom: -20, right: -20,
              width: 150, height: 150, border: `1px solid ${GOLD}22`,
              borderRadius: 2, pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: 24, left: 24,
              background: `${DARK}ee`, backdropFilter: "blur(10px)",
              border: `1px solid ${GOLD}33`, padding: "16px 24px", borderRadius: 4,
            }}>
              <div style={{ color: GOLD, fontSize: 28, fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>01+</div>
              <div style={{ color: "#888", fontSize: 11, letterSpacing: 2 }}>YEAR OF EXCELLENCE</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ padding: "100px 6vw" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Visual Stories</div>
          <h2 className="section-title">Our Gallery</h2>
          <div className="gold-line" />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "auto",
          gap: 12,
          maxWidth: 1100, margin: "0 auto",
        }}>
          <div className="gallery-item" style={{ gridRow: "1 / 3", height: 420 }}>
            <img src={galleryImages[0].src} alt="gallery" />
          </div>
          <div className="gallery-item" style={{ height: 200 }}>
            <img src={galleryImages[1].src} alt="gallery" />
          </div>
          <div className="gallery-item" style={{ height: 200 }}>
            <img src={galleryImages[2].src} alt="gallery" />
          </div>
          <div className="gallery-item" style={{ gridColumn: "2 / 4", height: 210 }}>
            <img src={galleryImages[3].src} alt="gallery" />
          </div>
          <div className="gallery-item" style={{ height: 220 }}>
            <img src={galleryImages[4].src} alt="gallery" />
          </div>
          <div className="gallery-item" style={{ gridRow: "3 / 5", height: 440 }}>
            <img src={galleryImages[5].src} alt="gallery" />
          </div>
        </div>
      </section>

      {/* ── RATE US ── */}
      <section id="ratings" style={{ padding: "100px 6vw", background: DARK2 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="section-label">Community</div>
          <h2 className="section-title">Rate Your Experience</h2>
          <div className="gold-line" />
        </div>

        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {/* Average Display */}
          <div style={{
            background: DARK3, border: `1px solid ${GOLD}22`,
            borderRadius: 4, padding: "36px 40px",
            textAlign: "center", marginBottom: 36,
          }}>
            <div style={{ color: GOLD, fontSize: 64, fontFamily: "'Playfair Display', serif", fontWeight: 900, lineHeight: 1 }}>
              {avgRating}
            </div>
            <div style={{ fontSize: 28, marginTop: 8 }}>
              {"★".repeat(Math.round(avgRating))}{"☆".repeat(5 - Math.round(avgRating))}
            </div>
            <div style={{ color: "#555", fontSize: 12, letterSpacing: 2, marginTop: 12, textTransform: "uppercase" }}>
              Based on {allRatings.length} reviews
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 24 }}>
              {[5, 4, 3, 2, 1].map((star) => {
                const count = allRatings.filter(r => r === star).length;
                const pct = Math.round((count / allRatings.length) * 100);
                return (
                  <div key={star} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "#666", fontSize: 12, width: 16 }}>{star}</span>
                    <span style={{ color: GOLD, fontSize: 14 }}>★</span>
                    <div style={{ flex: 1, height: 4, background: "#1e1e1e", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", width: `${pct}%`,
                        background: `linear-gradient(to right, ${GOLD}, ${GOLD_LIGHT})`,
                        borderRadius: 2, transition: "width 0.6s",
                      }} />
                    </div>
                    <span style={{ color: "#555", fontSize: 12, width: 30, textAlign: "right" }}>{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Star Picker */}
          {!submitted ? (
            <div style={{
              background: DARK3, border: `1px solid #222`,
              borderRadius: 4, padding: "32px 40px", textAlign: "center",
            }}>
              <p style={{ color: "#888", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 24 }}>
                Leave your rating
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 28 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="star-btn"
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    onClick={() => setUserRating(star)}>
                    <span style={{
                      color: star <= (hoveredStar || userRating) ? GOLD : "#333",
                      transition: "color 0.2s",
                    }}>★</span>
                  </button>
                ))}
              </div>
              <button className="cta-btn" onClick={handleRatingSubmit}
                style={{ opacity: userRating === 0 ? 0.5 : 1 }}>
                <span>Submit Rating</span>
              </button>
            </div>
          ) : (
            <div style={{
              background: `${GOLD}10`, border: `1px solid ${GOLD}33`,
              borderRadius: 4, padding: "32px", textAlign: "center",
            }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
              <p style={{ color: GOLD, fontSize: 16, fontFamily: "'Playfair Display', serif" }}>
                Thank you for your {userRating}★ rating!
              </p>
              <p style={{ color: "#666", fontSize: 13, marginTop: 8 }}>Your feedback means the world to us.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "100px 6vw" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Contact Us</h2>
          <div className="gold-line" />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 40, maxWidth: 1000, margin: "0 auto",
        }}>
          {/* Form */}
          <div>
            {!contactSent ? (
              <form onSubmit={handleContactSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <input className="input-field" placeholder="Your Name"
                  value={contactForm.name}
                  onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                <textarea className="input-field" placeholder="Your Message"
                  rows={6} style={{ resize: "vertical" }}
                  value={contactForm.message}
                  onChange={e => setContactForm({ ...contactForm, message: e.target.value })} />
                <button type="submit" className="cta-btn">
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div style={{
                background: `${GOLD}10`, border: `1px solid ${GOLD}33`,
                borderRadius: 4, padding: "40px", textAlign: "center",
              }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>✉️</div>
                <p style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 18 }}>
                  Message Sent!
                </p>
                <p style={{ color: "#666", fontSize: 13, marginTop: 8 }}>We'll get back to you soon.</p>
              </div>
            )}
          </div>

          {/* Map Placeholder */}
          <div style={{
            background: DARK3, border: `1px solid #222`,
            borderRadius: 4, overflow: "hidden", minHeight: 300,
            position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
              alt="Map placeholder" style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", filter: "brightness(0.3) saturate(0.5)",
              }} />
            <div style={{ position: "relative", textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>📍</div>
              <div style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 18 }}>DARKFLUX Café</div>
              <div style={{ color: "#888", fontSize: 13, marginTop: 6 }}>Kathmandu, Nepal</div>
              <div style={{ color: "#666", fontSize: 12, marginTop: 4 }}>9707136887</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        background: "#050505", borderTop: `1px solid #1a1a1a`,
        padding: "60px 6vw 36px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{
              color: GOLD, fontSize: 28, fontFamily: "'Playfair Display', serif",
              fontWeight: 900, letterSpacing: 6,
            }}>DARKFLUX</div>
            <div style={{ color: "#333", fontSize: 10, letterSpacing: 8, marginTop: 4 }}>C A F É</div>
            <div style={{ width: 40, height: 1, background: GOLD, margin: "20px auto" }} />
            <p style={{ color: "#444", fontSize: 13, maxWidth: 400, margin: "0 auto", lineHeight: 1.8 }}>
              Premium dining experience in the heart of Kathmandu.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 40 }}>
            {[
              { icon: "f", href: "https://facebook.com", label: "Facebook" },
              { icon: "✦", href: "https://instagram.com", label: "Instagram" },
            ].map((s, i) => (
              <a key={i} href={s.href} className="social-icon"
                target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>

          <div style={{
            borderTop: "1px solid #111", paddingTop: 24,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 12,
          }}>
            <p style={{ color: "#333", fontSize: 12 }}>
              © 2024 DARKFLUX Café. All rights reserved.
            </p>
            <p style={{ color: "#333", fontSize: 12 }}>
              Made with ♥ in Kathmandu
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
