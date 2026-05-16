// src/components/Navbar.jsx
import { useState } from 'react';

export default function Navbar({ activePage, setActivePage }) {
  const [skinDropOpen, setSkinDropOpen] = useState(false);

  const isSkincareActive = ['produk', 'kandungan', 'jeniskulit'].includes(activePage);

  const handleNav = (key) => {
    setActivePage(key);
    setSkinDropOpen(false);
  };

  return (
    <nav style={{
      background: '#f5ede4',
      borderBottom: '1px solid rgba(59,35,20,.08)',
      padding: '20px 48px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: 'Jost, sans-serif',
    }}>

      {/* BRAND */}
      <button onClick={() => handleNav('produk')} style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '2rem',
        fontWeight: 600,
        color: '#3b2314',
        letterSpacing: '.15em',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        lineHeight: 1,
      }}>
        GLŌW
      </button>

      {/* NAV LINKS */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>

        {/* HOME */}
        <button onClick={() => handleNav('produk')} style={navBtnStyle}
          onMouseEnter={e => e.currentTarget.style.color = '#c97b5a'}
          onMouseLeave={e => e.currentTarget.style.color = '#3b2314'}>
          Home
        </button>

        {/* TENTANG */}
        <button style={navBtnStyle}
          onMouseEnter={e => e.currentTarget.style.color = '#c97b5a'}
          onMouseLeave={e => e.currentTarget.style.color = '#3b2314'}>
          Tentang ▾
        </button>

        {/* SKINCARE DROPDOWN */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setSkinDropOpen(!skinDropOpen)}
            style={{
              ...navBtnStyle,
              background: isSkincareActive ? '#d4a08a' : 'none',
              color: isSkincareActive ? '#fff' : '#3b2314',
              borderRadius: 8,
            }}
            onMouseEnter={e => { if (!isSkincareActive) e.currentTarget.style.color = '#c97b5a'; }}
            onMouseLeave={e => { if (!isSkincareActive) e.currentTarget.style.color = '#3b2314'; }}
          >
            Skincare ▾
          </button>

          {skinDropOpen && (
            <>
              {/* Backdrop */}
              <div
                onClick={() => setSkinDropOpen(false)}
                style={{ position: 'fixed', inset: 0, zIndex: 998, background: 'transparent' }}
              />

              {/* Dropdown Box */}
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                background: '#ffffff',
                borderRadius: 16,
                padding: '16px 8px',
                boxShadow: '0 12px 40px rgba(59,35,20,.14)',
                minWidth: 220,
                zIndex: 999,
              }}>
                {/* Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 18px 12px',
                  fontSize: '.72rem',
                  fontWeight: 500,
                  letterSpacing: '.12em',
                  color: '#7a9e7e',
                  textTransform: 'uppercase',
                }}>
                  🌿 Ama
                </div>

                {/* Items */}
                {[
                  { key: 'produk',     label: 'Produk Skincare' },
                  { key: 'kandungan',  label: 'Kandungan Bahan' },
                  { key: 'jeniskulit', label: 'Jenis Kulit' },
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => handleNav(item.key)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      background: activePage === item.key ? '#f5ede4' : 'none',
                      border: 'none',
                      padding: '10px 18px',
                      fontFamily: 'Jost, sans-serif',
                      fontSize: '.9rem',
                      color: activePage === item.key ? '#c97b5a' : '#3b2314',
                      fontWeight: activePage === item.key ? 500 : 400,
                      cursor: 'pointer',
                      borderRadius: 10,
                      transition: 'all .15s',
                    }}
                    onMouseEnter={e => {
                      if (activePage !== item.key) {
                        e.currentTarget.style.background = '#f5ede4';
                        e.currentTarget.style.color = '#c97b5a';
                      }
                    }}
                    onMouseLeave={e => {
                      if (activePage !== item.key) {
                        e.currentTarget.style.background = 'none';
                        e.currentTarget.style.color = '#3b2314';
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* MAKEUP */}
        <button style={navBtnStyle}
          onMouseEnter={e => e.currentTarget.style.color = '#c97b5a'}
          onMouseLeave={e => e.currentTarget.style.color = '#3b2314'}>
          Makeup ▾
        </button>

        {/* PANDUAN */}
        <button style={navBtnStyle}
          onMouseEnter={e => e.currentTarget.style.color = '#c97b5a'}
          onMouseLeave={e => e.currentTarget.style.color = '#3b2314'}>
          Panduan ▾
        </button>

        {/* LAINNYA */}
        <button style={navBtnStyle}
          onMouseEnter={e => e.currentTarget.style.color = '#c97b5a'}
          onMouseLeave={e => e.currentTarget.style.color = '#3b2314'}>
          Lainnya
        </button>

      </div>
    </nav>
  );
}

const navBtnStyle = {
  fontFamily: 'Jost, sans-serif',
  fontWeight: 500,
  fontSize: '.78rem',
  letterSpacing: '.12em',
  textTransform: 'uppercase',
  color: '#3b2314',
  padding: '8px 16px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  borderRadius: 6,
  transition: 'color .2s',
  whiteSpace: 'nowrap',
  lineHeight: 1,
};