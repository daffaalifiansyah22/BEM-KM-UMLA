import { useEffect, useState } from 'react'
import './App.css'

const navigation = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kepengurusan', href: '#kepengurusan' },
  { label: 'Departemen', href: '#departemen' },
  { label: 'Program kerja', href: '#program-kerja' },
  { label: 'Kabar', href: '#kabar' },
]

const departments = [
  ['01', '[Nama departemen]', 'Tambahkan deskripsi tugas, fokus kerja, dan ruang lingkup departemen di sini.'],
  ['02', '[Nama departemen]', 'Jelaskan peran departemen dan kontribusinya untuk mahasiswa.'],
  ['03', '[Nama departemen]', 'Isi dengan informasi resmi sesuai struktur kepengurusan yang berlaku.'],
  ['04', '[Nama departemen]', 'Lengkapi tanggung jawab dan program utama departemen ini.'],
]

const programs = [
  ['01', '[Nama program kerja]', 'Tuliskan ringkasan tujuan dan sasaran program setelah informasi resmi tersedia.', 'Program unggulan'],
  ['02', '[Nama program kerja]', 'Tambahkan deskripsi kegiatan, waktu pelaksanaan, dan informasi pendaftaran.', 'Kolaborasi'],
  ['03', '[Nama program kerja]', 'Gunakan bagian ini untuk program kerja yang telah disetujui organisasi.', 'Untuk mahasiswa'],
]

const news = [
  ['https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=85', '01', '[Judul berita atau kegiatan]', 'Isi ringkasan berita setelah dokumentasi dan informasi kegiatan tersedia.'],
  ['https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=85', '02', '[Judul berita atau kegiatan]', 'Bagikan kabar organisasi dan aktivitas mahasiswa di ruang ini.'],
  ['https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85', '03', '[Judul berita atau kegiatan]', 'Tambahkan tanggal, dokumentasi, dan tautan berita resmi di sini.'],
]

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'arrow') {
    return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  }
  if (name === 'instagram') {
    return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
  }
  if (name === 'mail') {
    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  }
  if (name === 'pin') {
    return <svg {...common}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
  }
  return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="BEM KM UMLA — beranda" onClick={closeMenu}>
          <span className="brand-mark"><img src="/bem-km-umla-logo.png" alt="Logo BEM KM UMLA" /></span>
          <span className="brand-copy"><strong>BEM KM UMLA</strong><small>Universitas Muhammadiyah Lamongan</small></span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigasi utama">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
          <a className="nav-contact" href="#kontak" onClick={closeMenu}>Hubungi kami <Icon name="up-right" size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-grain" />
          <div className="hero-content">
            <div className="hero-kicker"><span /> Suara mahasiswa, gerak bersama</div>
            <h1>BEM KM<br /><span>UMLA</span></h1>
            <p className="hero-tagline">Ruang bertumbuh, berdaya,<br />dan membawa perubahan.</p>
            <p className="hero-description">Bersama membangun ruang kolaborasi mahasiswa yang terbuka, progresif, dan bermakna.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#tentang">Kenali kami <Icon name="arrow" /></a>
              <a className="button button-quiet" href="#program-kerja">Lihat program kerja <Icon name="arrow" /></a>
            </div>
            <div className="hero-scroll"><span className="scroll-line" /> Gulir untuk mengenal lebih jauh</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-logo-card"><img src="/bem-km-umla-logo.png" alt="" /></div>
            <div className="hero-side-note">BERGERAK<br />BERSAMA</div>
            <span className="hero-coordinate">06° 52' S&nbsp; · &nbsp;112° 24' E</span>
          </div>
          <div className="hero-bottom"><span>UNIVERSITAS MUHAMMADIYAH LAMONGAN</span><span>ORGANISASI MAHASISWA</span></div>
        </section>

        <section className="about section-pad" id="tentang">
          <div className="about-intro" data-reveal>
            <span className="eyebrow">01 — Tentang kami</span>
            <h2>Organisasi mahasiswa.<br /><em>Ruang untuk semua.</em></h2>
          </div>
          <div className="about-copy" data-reveal>
            <p className="lead">BEM KM UMLA adalah ruang kolaborasi dan representasi mahasiswa Universitas Muhammadiyah Lamongan.</p>
            <p>Bagian ini dapat dilengkapi dengan sejarah singkat, profil, dan perjalanan organisasi berdasarkan informasi resmi BEM KM UMLA.</p>
            <a className="text-link" href="#kabinet">Kenali kabinet <Icon name="arrow" size={16} /></a>
          </div>
          <div className="about-values" data-reveal>
            <article><span className="value-index">A</span><h3>Visi</h3><p>[Tambahkan visi resmi organisasi di sini.]</p></article>
            <article><span className="value-index">B</span><h3>Misi</h3><p>[Lengkapi dengan misi resmi BEM KM UMLA.]</p></article>
            <article><span className="value-index">C</span><h3>Tujuan &amp; fungsi</h3><p>[Jelaskan tujuan serta fungsi organisasi sesuai ketetapan resmi.]</p></article>
          </div>
        </section>

        <section className="cabinet" id="kabinet">
          <div className="cabinet-copy" data-reveal>
            <span className="eyebrow eyebrow-gold">02 — Kabinet</span>
            <h2>Masa bakti<br /><em>yang bermakna.</em></h2>
            <p>Ruang untuk mengenal nama kabinet, filosofi, dan nilai yang menjadi pijakan bersama selama satu periode kepengurusan.</p>
            <div className="cabinet-facts">
              <div><span>Nama kabinet</span><strong>[Nama kabinet]</strong></div>
              <div><span>Periode</span><strong>[Tahun — Tahun]</strong></div>
            </div>
          </div>
          <div className="cabinet-emblem" data-reveal>
            <div className="emblem-ring"><img src="/bem-km-umla-logo.png" alt="Logo BEM KM UMLA" /></div>
            <span className="emblem-caption">FILOSOFI &amp; MAKNA LOGO KABINET</span>
            <p>[Tambahkan filosofi kabinet dan makna logo apabila tersedia.]</p>
          </div>
        </section>

        <section className="team section-pad" id="kepengurusan">
          <SectionHeading
            eyebrow="03 — Struktur kepengurusan"
            title={<>Bersama, kita<br /><em>melangkah.</em></>}
            description="Kenali orang-orang yang mengemban amanah dalam kepengurusan BEM KM UMLA."
          />
          <div className="team-grid">
            {[
              ['Ketua BEM', '[Nama ketua BEM]', '[Fakultas / program studi]'],
              ['Wakil ketua BEM', '[Nama wakil ketua BEM]', '[Fakultas / program studi]'],
              ['Sekretaris', '[Nama sekretaris]', '[Fakultas / program studi]'],
              ['Bendahara', '[Nama bendahara]', '[Fakultas / program studi]'],
              ['Pengurus / anggota', '[Nama pengurus / anggota]', '[Jabatan / departemen]'],
              ['Pengurus / anggota', '[Nama pengurus / anggota]', '[Jabatan / departemen]'],
              ['Pengurus / anggota', '[Nama pengurus / anggota]', '[Jabatan / departemen]'],
              ['Pengurus / anggota', '[Nama pengurus / anggota]', '[Jabatan / departemen]'],
            ].map(([role, name, affiliation], index) => (
              <article className={`person-card${index < 2 ? ' person-card--lead' : ''}`} key={`${role}-${index}`} data-reveal>
                <div className={`person-portrait portrait-${index + 1}`}>
                  <span className="portrait-number">0{index + 1}</span>
                  <span className="portrait-placeholder">Foto<br />pengurus</span>
                  <span className="portrait-initial">{index < 2 ? 'BEM' : 'KM'}</span>
                </div>
                <div className="person-info"><span>{role}</span><h3>{name}</h3><small>{affiliation}</small></div>
                <a href="#kontak" className="person-link" aria-label={`Informasi ${role}`}><Icon name="up-right" size={17} /></a>
              </article>
            ))}
          </div>
          <p className="placeholder-note"><span>*</span> Foto dan nama pengurus merupakan placeholder. Ganti setelah data resmi tersedia.</p>
        </section>

        <section className="departments section-pad" id="departemen">
          <div className="department-heading" data-reveal>
            <SectionHeading
              eyebrow="04 — Departemen"
              title={<>Satu tujuan,<br /><em>banyak kontribusi.</em></>}
              description="Setiap departemen memiliki ruang kontribusi. Lengkapi daftar ini dengan nama dan tugas resmi masing-masing."
            />
            <a className="text-link" href="#kontak">Tanya lebih lanjut <Icon name="arrow" size={16} /></a>
          </div>
          <div className="department-list">
            {departments.map(([number, name, description]) => (
              <article className="department-row" key={number} data-reveal>
                <span className="department-number">{number}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <Icon name="up-right" size={18} />
              </article>
            ))}
          </div>
        </section>

        <section className="programs section-pad" id="program-kerja">
          <div className="programs-top" data-reveal>
            <SectionHeading
              eyebrow="05 — Program kerja"
              title={<>Dari gagasan<br /><em>menjadi aksi.</em></>}
              description="Temukan inisiatif dan kegiatan BEM KM UMLA untuk mahasiswa. Informasi berikut menunggu data resmi."
            />
            <span className="programs-stamp">Ruang<br />Kolaborasi<br /><b>UMLA</b></span>
          </div>
          <div className="program-grid">
            {programs.map(([number, title, description, label]) => (
              <article className="program-card" key={number} data-reveal>
                <div className="program-card-top"><span>PROGRAM {number}</span><span className="program-dot" /></div>
                <div className={`program-art program-art-${number}`}>
                  <span className="art-shape art-shape-one" /><span className="art-shape art-shape-two" />
                  <span className="art-number">{number}</span>
                </div>
                <div className="program-card-copy"><span className="program-label">{label}</span><h3>{title}</h3><p>{description}</p><a href="#kontak" aria-label={`Informasi ${title}`}><Icon name="arrow" size={17} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="news section-pad" id="kabar">
          <div className="news-heading" data-reveal>
            <SectionHeading
              eyebrow="06 — Kabar & dokumentasi"
              title={<>Cerita yang<br /><em>layak dibagikan.</em></>}
              description="Kabar, agenda, dan dokumentasi kegiatan mahasiswa dalam satu ruang."
            />
            <span className="news-label">BERITA &amp; KEGIATAN / UMLA</span>
          </div>
          <div className="news-grid">
            {news.map(([image, number, title, description]) => (
              <article className="news-card" key={number} data-reveal>
                <div className="news-image"><img src={image} alt="" loading="lazy" /><span className="news-image-label">FOTO ILUSTRASI</span><span className="news-index">{number}</span></div>
                <div className="news-copy"><span className="news-date">[Tanggal kegiatan]</span><h3>{title}</h3><p>{description}</p><a href="#kontak">Selengkapnya <Icon name="arrow" size={15} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="kontak">
          <div className="contact-mark" data-reveal><img src="/bem-km-umla-logo.png" alt="Logo BEM KM UMLA" /></div>
          <div className="contact-main" data-reveal>
            <span className="eyebrow eyebrow-gold">07 — Mari terhubung</span>
            <h2>Ada gagasan?<br /><em>Kami mendengarkan.</em></h2>
            <p>Ruang komunikasi terbuka untuk seluruh mahasiswa. Hubungi kanal resmi BEM KM UMLA.</p>
            <a className="button button-gold" href="mailto:[email-resmi]">Kirim pesan <Icon name="arrow" /></a>
          </div>
          <div className="contact-details" data-reveal>
            <a href="https://instagram.com/[akun-instagram]" target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="instagram" /></span><span><small>Instagram</small><strong>@[akun-instagram]</strong></span><Icon name="up-right" size={16} /></a>
            <a href="mailto:[email-resmi]"><span className="contact-icon"><Icon name="mail" /></span><span><small>Email resmi</small><strong>[email@univ.ac.id]</strong></span><Icon name="up-right" size={16} /></a>
            <div className="contact-location"><span className="contact-icon"><Icon name="pin" /></span><span><small>Alamat kampus</small><strong>[Alamat resmi kampus]</strong></span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#beranda"><img src="/bem-km-umla-logo.png" alt="" /><span>BEM KM UMLA<small>Universitas Muhammadiyah Lamongan</small></span></a>
        <span className="footer-motto">Bergerak bersama, bertumbuh bermakna.</span>
        <a className="back-top" href="#beranda">Kembali ke atas <Icon name="up-right" size={15} /></a>
        <span className="footer-copyright">© BEM KM UMLA. Informasi resmi menunggu pembaruan.</span>
      </footer>
    </div>
  )
}

export default App
