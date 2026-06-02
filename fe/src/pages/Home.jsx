import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import productService from '../services/productService';
import categoryService from '../services/categoryService';
import { LayoutGrid } from 'lucide-react';

/* ─── Bảng màu Xanh hiện đại (Deep Ocean & Electric Blue) ─── */
const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap');

  :root {
    --bg-main:    #F0F4F8;
    --ink:        #0F172A; /* Xanh Navy tối */
    --primary:    #2563EB; /* Xanh Royal Blue */
    --accent:     #06B6D4; /* Xanh Cyan */
    --accent-light: #E0F2FE;
    --success:    #10B981;
    --muted:      #64748B;
    --surface:    #FFFFFF;
    --border:     rgba(15, 23, 42, 0.08);
    --radius-sm:  8px;
    --radius-md:  16px;
    --radius-lg:  24px;
  }

  .home-root {
    background: var(--bg-main);
    min-height: 100vh;
    font-family: 'Plus Jakarta Sans', sans-serif;
    color: var(--ink);
  }

  /* ── Marquee ticker ── */
  .ticker-wrap { overflow: hidden; background: var(--ink); padding: 12px 0; }
  .ticker-track {
    display: flex; gap: 0;
    animation: ticker-scroll 28s linear infinite;
    width: max-content;
  }
  .ticker-track:hover { animation-play-state: paused; }
  .ticker-item {
    white-space: nowrap;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #fff;
    padding: 0 40px;
  }
  .ticker-dot {
    color: var(--accent);
    margin: 0 4px;
  }
  @keyframes ticker-scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }

  /* ── Hero banner ── */
  .hero-banner {
    position: relative;
    background: #0B1120; /* Nền tối sâu */
    overflow: hidden;
    min-height: 520px;
    display: flex;
    align-items: center;
  }
  .hero-grid-bg {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(37, 99, 235, 0.1) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37, 99, 235, 0.1) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .hero-circle {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(6, 182, 212, 0.2);
    background: radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 70%);
  }
  .hero-content {
    position: relative;
    z-index: 2;
    max-width: 1280px;
    margin: 0 auto;
    padding: 80px 48px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
    width: 100%;
  }
  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(37, 99, 235, 0.15);
    border: 1px solid rgba(37, 99, 235, 0.3);
    border-radius: 100px;
    padding: 6px 16px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 24px;
  }
  .hero-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 2s infinite; }
  @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }

  .hero-title {
    font-size: clamp(40px, 5vw, 64px);
    font-weight: 800;
    line-height: 1.05;
    color: #fff;
    margin: 0 0 24px;
    letter-spacing: -0.02em;
  }
  .hero-title em { color: var(--accent); font-style: normal; }
  .hero-subtitle {
    font-size: 16px;
    line-height: 1.7;
    color: #94A3B8;
    margin: 0 0 40px;
    max-width: 440px;
  }
  .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--primary);
    color: #fff;
    font-weight: 700;
    font-size: 14px;
    padding: 16px 32px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
  }
  .btn-primary:hover { 
    background: #1D4ED8; 
    transform: translateY(-2px); 
    box-shadow: 0 12px 24px rgba(37, 99, 235, 0.3); 
  }
  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    color: #fff;
    font-weight: 600;
    font-size: 14px;
    padding: 16px 32px;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.2);
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-ghost:hover { background: rgba(255,255,255,0.05); border-color: #fff; }

  .hero-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: rgba(255,255,255,0.1);
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.1);
  }
  .hero-stat {
    background: rgba(15, 23, 42, 0.6);
    padding: 28px 24px;
    text-align: center;
    backdrop-filter: blur(12px);
  }
  .hero-stat-num {
    font-size: 32px;
    font-weight: 800;
    color: #fff;
    display: block;
    margin-bottom: 4px;
  }
  .hero-stat-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* ── Section shared ── */
  .section { max-width: 1280px; margin: 0 auto; padding: 80px 48px; }

  .section-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 48px;
    gap: 24px;
  }
  .section-label {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--primary);
    margin-bottom: 10px;
  }
  .section-title {
    font-size: clamp(28px, 3vw, 36px);
    font-weight: 800;
    color: var(--ink);
    margin: 0;
    line-height: 1.15;
  }
  .see-all-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 700;
    color: var(--primary);
    background: var(--accent-light);
    border: none;
    border-radius: 100px;
    padding: 12px 24px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .see-all-btn:hover { background: var(--primary); color: #fff; }

  /* ── Category pills ── */
  .cat-strip {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 56px;
  }
  .cat-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px;
    border-radius: 100px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
  }
  .cat-pill:hover {
    border-color: var(--primary);
    color: var(--primary);
    transform: translateY(-2px);
  }
  .cat-pill.active {
    background: var(--primary);
    border-color: var(--primary);
    color: #fff;
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.2);
  }

  /* ── Product grid ── */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 32px;
  }

  /* ── Skeleton loader ── */
  .skeleton-card {
    background: var(--surface);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    overflow: hidden;
    height: 380px;
  }
  .skeleton-img {
    height: 60%;
    background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }
  .skeleton-body { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
  .skeleton-line {
    height: 14px;
    border-radius: 4px;
    background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }
  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Empty state ── */
  .empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 80px 24px;
    background: var(--surface);
    border-radius: var(--radius-lg);
    border: 2px dashed var(--border);
  }
  .empty-icon {
    width: 64px; height: 64px;
    background: var(--accent-light);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px;
    margin: 0 auto 20px;
  }

  /* ── Promo strip ── */
  .promo-strip {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    position: relative;
    overflow: hidden;
    margin: 0 48px 80px;
    border-radius: var(--radius-lg);
  }
  .promo-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 80px 64px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 40px;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .promo-badge {
    display: inline-block;
    background: rgba(255,255,255,0.2);
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    color: #fff;
    margin-bottom: 16px;
  }
  .promo-title {
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 800;
    color: #fff;
    margin: 0 0 16px;
    line-height: 1.1;
  }
  .promo-sub {
    font-size: 18px;
    color: rgba(255,255,255,0.9);
    margin: 0;
  }
  .promo-btn {
    background: #fff;
    color: var(--primary);
    font-weight: 800;
    padding: 18px 40px;
    border-radius: 14px;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
  }
  .promo-btn:hover { transform: scale(1.05); box-shadow: 0 20px 40px rgba(0,0,0,0.2); }

  @media (max-width: 900px) {
    .hero-content { grid-template-columns: 1fr; gap: 40px; padding: 60px 24px; }
    .section { padding: 56px 24px; }
    .promo-strip { margin: 0 24px 60px; }
    .promo-inner { grid-template-columns: 1fr; padding: 48px 24px; text-align: center; }
  }
  @media (max-width: 600px) {
    .product-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .hero-stats { grid-template-columns: 1fr; }
  }
`;

const TICKER_ITEMS = [
  'Hàng mới về mỗi ngày',
  'Freeship đơn từ 299K',
  'Đổi trả trong 30 ngày',
  'Bảo hành chính hãng',
  'Thanh toán an toàn',
  'Hỗ trợ khách hàng 24/7',
];

const Skeletons = ({ count = 8 }) =>
  Array.from({ length: count }).map((_, i) => (
    <div key={i} className="skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton-line" style={{ width: '80%' }} />
        <div className="skeleton-line" style={{ width: '55%' }} />
        <div className="skeleton-line" style={{ width: '40%', marginTop: 8 }} />
      </div>
    </div>
  ));

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState(null);
  const [loading, setLoading] = useState(true);

  /* Inject styles */
  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = GLOBAL_STYLE;
    el.id = 'home-custom-theme';
    if (!document.getElementById('home-custom-theme')) document.head.appendChild(el);
    return () => { const s = document.getElementById('home-custom-theme'); if (s) s.remove(); };
  }, []);

  /* Fetch initial data */
  useEffect(() => {
    (async () => {
      try {
        const [catData, prodData] = await Promise.all([
          categoryService.getAll(),
          productService.getAll(),
        ]);
        setCategories(catData || []);
        setProducts(prodData.content || prodData || []);
      } catch (err) {
        console.error('Home init error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /* Category filter handler */
  const handleFilter = async (catId) => {
    setLoading(true);
    setActiveCat(catId);
    try {
      const data = catId === null
        ? await productService.getAll()
        : await productService.getByCategory(catId);
      setProducts(data.content || data || []);
    } catch (err) {
      console.error('Filter error:', err);
    } finally {
      setLoading(false);
    }
  };

  const tickerAll = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="home-root">
      <Header />

      {/* ── Ticker ── */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {tickerAll.map((txt, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot">✦</span> {txt} <span className="ticker-dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="hero-banner">
        <div className="hero-grid-bg" />
        <div className="hero-circle" style={{ width: 500, height: 500, top: -150, right: -100 }} />
        <div className="hero-circle" style={{ width: 300, height: 300, bottom: 50, right: 200 }} />

        <div className="hero-content">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              2025-2026
            </div>
            <h1 className="hero-title">
              Nâng tầm<br />
              trải nghiệm <em>số của bạn</em>
            </h1>
            <p className="hero-subtitle">
              Đón đầu xu hướng với những thiết bị công nghệ mới nhất. 
              Cam kết chính hãng, bảo hành 1 đổi 1 trong 30 ngày.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => handleFilter(null)}>
                Khám phá ngay
              </button>
              <button className="btn-ghost">
                Xem video review
              </button>
            </div>
          </div>

          <div className="hero-stats">
            {[
              { num: '50K+', label: 'Khách hàng' },
              { num: '200+', label: 'Thương hiệu' },
              { num: '24H',   label: 'Giao hàng' },
            ].map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-num">{s.num}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Categories ── */}
      <section className="section">
        <div className="section-header">
          <div>
            <p className="section-label">Danh mục</p>
            <h2 className="section-title">Lựa chọn của bạn</h2>
          </div>
        </div>

        <div className="cat-strip">
          <button
            className={`cat-pill${activeCat === null ? ' active' : ''}`}
            onClick={() => handleFilter(null)}
          >
            <LayoutGrid size={18} />
            Tất cả sản phẩm
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`cat-pill${activeCat === cat.id ? ' active' : ''}`}
              onClick={() => handleFilter(cat.id)}
            >
              {cat.name || cat.categoryName}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {loading ? (
            <Skeletons count={8} />
          ) : products.length > 0 ? (
            products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📂</div>
              <p>Hiện chưa có sản phẩm nào trong danh mục này</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Promo Strip ── */}
      <div className="promo-strip">
        <div className="promo-inner">
          <div>
            <span className="promo-badge">Limited Time</span>
            <h2 className="promo-title">Giảm đến 45%<br />Dòng sản phẩm Gaming</h2>
            <p className="promo-sub">Áp dụng cho thành viên MeiStore khi thanh toán qua thẻ.</p>
          </div>
          <button className="promo-btn">Nhận ưu đãi ngay</button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;