const { useState, useEffect, useRef } = React;

const NOMOR_WHATSAPP = "6288985715254";

const API_BASE_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000/api"
    : "/api";

function ubahFormatProduk(data) {
  return data.map((produk) => ({
    id: produk.id,
    nama: produk.name,
    kategori: produk.category,
    harga: produk.price,
    stok: produk.stock,
    deskripsi: produk.description,
    gambar: produk.image,
  }));
}

function rupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

function kembaliKeAtas() {
  if (window.linkoraLenis) {
    window.linkoraLenis.scrollTo(0, {
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
}

function TombolKeAtas() {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const periksaScroll = () => {
      const posisi = window.linkoraLenis
        ? window.linkoraLenis.scroll
        : window.scrollY;

      setTampil(posisi > 250);
    };

    window.addEventListener("scroll", periksaScroll, {
      passive: true,
    });

    if (window.linkoraLenis) {
      window.linkoraLenis.on("scroll", periksaScroll);
    }

    periksaScroll();

    return () => {
      window.removeEventListener("scroll", periksaScroll);

      if (window.linkoraLenis) {
        window.linkoraLenis.off("scroll", periksaScroll);
      }
    };
  }, []);

  return (
    <button
      className={`back-to-top ${tampil ? "visible" : ""}`}
      onClick={kembaliKeAtas}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      tabIndex={tampil ? 0 : -1}
    >
      <Ikon nama="panahKanan" ukuran={19} />
    </button>
  );
}

function BottomTabBar() {
  const [active, setActive] = useState("beranda");

  const menu = [
    {
      id: "beranda",
      label: "Beranda",
      icon: (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v11h14V9" />
          <path d="M9 20v-7h6v7" />
        </>
      ),
    },
    {
      id: "keunggulan",
      label: "Keunggulan",
      icon: (
        <>
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </>
      ),
    },
    {
      id: "katalog",
      label: "Katalog",
      icon: (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
      ),
    },
    {
      id: "kontak",
      label: "Kontak",
      icon: (
        <>
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5Z" />
          <path d="M8 11h8M8 14h5" />
        </>
      ),
    },
  ];

  useEffect(() => {
    const sections = menu
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="bottom-tab-bar" aria-label="Navigasi utama">
      {menu.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`bottom-tab-item ${active === item.id ? "active" : ""}`}
          aria-current={active === item.id ? "page" : undefined}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {item.icon}
          </svg>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

function Ikon({ nama, ukuran = 18 }) {
  const bentuk = {
    jaringan: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="19" r="2.5" />
        <circle cx="19" cy="19" r="2.5" />
        <path d="M12 7.5v4M7 17l3.5-4M17 17l-3.5-4" />
      </>
    ),
    panah: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    cari: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4 4" />
      </>
    ),
    tambah: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    pesan: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.1A8.4 8.4 0 1 1 21 11.5Z" />
        <path d="M8 11h8M8 14h5" />
      </>
    ),
    kotak: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="M3 8v9l9 5 9-5V8M12 13v9" />
      </>
    ),
    centang: (
      <>
        <path d="m5 12 4 4L19 6" />
      </>
    ),
    panahKanan: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
  };

  return (
    <svg
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {bentuk[nama]}
    </svg>
  );
}

/* Animasi Lottie sederhana buatan sendiri.
   Tidak mengambil aset animasi berbayar dari pihak lain. */

const ANIMASI_JARINGAN = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 180,
  h: 180,
  nm: "Animasi Jaringan Linkora",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Lingkaran jaringan",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            {
              t: 0,
              s: [0],
              e: [360],
              i: { x: [0.3], y: [1] },
              o: { x: [0.7], y: [0] },
            },
            { t: 90, s: [360] },
          ],
        },
        p: { a: 0, k: [90, 90, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [94, 94] },
              p: { a: 0, k: [0, 0] },
            },
            {
              ty: "st",
              c: { a: 0, k: [0.56, 0.71, 0.89, 1] },
              o: { a: 0, k: 85 },
              w: { a: 0, k: 3 },
              lc: 2,
              lj: 2,
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [13, 13] },
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.56, 0.71, 0.89, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0,
    },
  ],
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const periksaScroll = () => {
      const posisi = window.linkoraLenis
        ? window.linkoraLenis.scroll
        : window.scrollY;

      setScrolled(posisi > 60);
    };

    window.addEventListener("scroll", periksaScroll, {
      passive: true,
    });

    if (window.linkoraLenis) {
      window.linkoraLenis.on("scroll", periksaScroll);
    }

    periksaScroll();

    return () => {
      window.removeEventListener("scroll", periksaScroll);

      if (window.linkoraLenis) {
        window.linkoraLenis.off("scroll", periksaScroll);
      }
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a
          href="#"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            kembaliKeAtas();
          }}
        >
          Linkora
        </a>

        <nav className="nav-links">
          <a href="#" className="active">
            Beranda
          </a>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#katalog">Katalog</a>
          <a href="#kontak">Kontak</a>
        </nav>

        <a href="#katalog" className="nav-contact">
          Lihat Produk <Ikon nama="panah" ukuran={14} />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const judulRef = useRef(null);

  useEffect(() => {
    const elemen = judulRef.current;
    if (!elemen || !window.RoughNotation) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const catatan = window.RoughNotation.annotate(elemen, {
            type: "underline",
            color: "#8FB4E3",
            strokeWidth: 3,
            padding: 4,
            animationDuration: 1100,
            iterations: 1,
          });

          catatan.show();
          observer.disconnect();
        }
      },
      { threshold: 0.7 },
    );

    observer.observe(elemen);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="beranda">
      <div className="hero-background" id="hero-network"></div>
      <div className="hero-shade"></div>

      <div className="container hero-content">
        <h1>
          Setiap koneksi punya
          <br />
          <span className="hero-highlight" ref={judulRef}>
            kemungkinan.
          </span>
        </h1>

        <p className="hero-description">
          Temukan perlengkapan jaringan pilihan untuk membangun koneksi yang
          lebih baik. Dari kebutuhan rumah, sekolah, hingga usaha.
        </p>

        <div className="hero-actions">
          <a href="#katalog" className="button button-primary">
            Jelajahi Katalog <Ikon nama="panah" ukuran={16} />
          </a>
          <a href="#keunggulan" className="button button-secondary">
            Kenali Linkora
          </a>
        </div>
      </div>
    </section>
  );
}

function Fitur() {
  const fitur = [
    {
      id: "fitur-1",
      nomor: "01",
      label: "KOLEKSI PRODUK",
      judul: "Pilihan produk",
      deskripsi:
        "Temukan perangkat jaringan yang sesuai untuk kebutuhan rumah, sekolah, maupun bisnis.",
    },
    {
      id: "fitur-2",
      nomor: "02",
      label: "PEMESANAN MUDAH",
      judul: "Praktis dalam memesan",
      deskripsi:
        "Hubungi Linkora secara langsung melalui WhatsApp untuk menanyakan produk dan pemesanan.",
    },
    {
      id: "fitur-3",
      nomor: "03",
      label: "INFORMASI PRODUK",
      judul: "Semua lebih jelas",
      deskripsi:
        "Kenali kategori, harga, deskripsi, dan ketersediaan produk sebelum menentukan pilihan.",
    },
  ];

  return (
    <section className="features-section" id="keunggulan">
      <div className="container">
        <div className="features-heading reveal">
          <div>
            <div className="section-label">KENAPA LINKORA?</div>
            <h2 className="section-title">
              Lebih mudah menemukan
              <br />
              perangkat yang tepat.
            </h2>
          </div>

          <p className="features-intro">
            Pengalaman menjelajahi perlengkapan jaringan yang lebih praktis,
            informatif, dan mudah dipahami.
          </p>
        </div>

        <div className="features-grid">
          {fitur.map((item) => (
            <article className="feature-card reveal" key={item.id}>
              <div className="feature-card-top">
                <span className="feature-number">{item.nomor}</span>
                <span className="feature-line"></span>
                <span className="feature-label">{item.label}</span>
              </div>

              <div className="feature-image">
                <img
                  src={
                    item.id === "fitur-1"
                      ? "./assets/images/pilihan produk.jpg"
                      : item.id === "fitur-2"
                        ? "./assets/images/praktis dalam memesan.jpg"
                        : "./assets/images/semua lebih jelas.jpg"
                  }
                  alt={item.judul}
                  loading="lazy"
                />
              </div>

              <div className="feature-card-content">
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </div>

              <div className="feature-card-bottom">
                <span>LINKORA</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function KartuProduk({ produk }) {
  const tersedia = produk.stok > 0;

  function pesanProduk() {
    const pesan = `Halo Linkora, saya ingin memesan ${produk.nama}. Apakah produk ini masih tersedia?`;
    const url = `https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={produk.gambar}
          alt={produk.nama}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/600x400/16294A/8FB4E3?text=Linkora";
          }}
        />
        <span className="product-tag">{produk.kategori}</span>
      </div>

      <div className="product-content">
        <div className="product-category">{produk.kategori}</div>
        <h3 className="product-name">{produk.nama}</h3>
        <p className="product-description">{produk.deskripsi}</p>

        <div className="product-divider"></div>

        <div className="product-bottom">
          <div>
            <div className="product-price">{rupiah(produk.harga)}</div>
            <div className={`product-stock ${tersedia ? "" : "empty"}`}>
              {tersedia ? `Stok tersedia: ${produk.stok}` : "Stok habis"}
            </div>
          </div>

          <button
            className="order-button"
            onClick={pesanProduk}
            disabled={!tersedia}
            aria-label={`Pesan ${produk.nama}`}
            title={tersedia ? "Pesan melalui WhatsApp" : "Stok habis"}
          >
            <Ikon nama="pesan" ukuran={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

function Katalog() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [pencarian, setPencarian] = useState("");

  const [produk, setProduk] = useState([]);
  const [kategori, setKategori] = useState([]);
  const [status, setStatus] = useState("loading");
  const [percobaan, setPercobaan] = useState(0);

  const gridRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    async function ambilData() {
      try {
        setStatus("loading");

        const [responsProduk, responsKategori] = await Promise.all([
          fetch(`${API_BASE_URL}/products`, {
            signal: controller.signal,
          }),
          fetch(`${API_BASE_URL}/products/categories`, {
            signal: controller.signal,
          }),
        ]);

        if (!responsProduk.ok || !responsKategori.ok) {
          throw new Error("Gagal mengambil data dari server.");
        }

        const dataProduk = await responsProduk.json();
        const dataKategori = await responsKategori.json();

        if (!dataProduk.success || !dataKategori.success) {
          throw new Error("Respons API tidak valid.");
        }

        setProduk(ubahFormatProduk(dataProduk.data));
        setKategori(dataKategori.data);
        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Gagal mengambil katalog:", error);
        setStatus("error");
      }
    }

    ambilData();

    return () => controller.abort();
  }, [percobaan]);

  const hasil = produk.filter((item) => {
    const cocokKategori =
      kategoriAktif === "Semua" || item.kategori === kategoriAktif;

    const kata = pencarian.toLowerCase().trim();

    const cocokKata =
      item.nama.toLowerCase().includes(kata) ||
      item.kategori.toLowerCase().includes(kata);

    return cocokKategori && cocokKata;
  });

  useEffect(() => {
    if (status !== "success" || !gridRef.current) return;

    const kartu = gridRef.current.querySelectorAll(".product-card");

    if (kartu.length > 0) {
      gsap.fromTo(
        kartu,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
        },
      );
    }
  }, [hasil.length, kategoriAktif, pencarian, status]);

  return (
    <section className="section catalog-section" id="katalog">
      <div className="container">
        {/* Header Katalog */}
        <div className="catalog-heading">
          <div>
            <div className="section-label">KATALOG PRODUK</div>
            <h2 className="section-title">Temukan Perangkat Jaringan</h2>
            <p className="section-description">
              Pilih perangkat jaringan yang sesuai dengan kebutuhanmu.
            </p>
          </div>

          {status === "success" && (
            <p className="catalog-count">
              {hasil.length} dari {produk.length} produk
            </p>
          )}
        </div>

        {/* Pencarian */}
        <div className="catalog-tools">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari nama produk atau kategori..."
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Kategori */}
        {status === "success" && (
          <div className="category-list">
            {kategori.map((item) => (
              <button
                key={item}
                className={`category-button ${
                  kategoriAktif === item ? "selected" : ""
                }`}
                onClick={() => setKategoriAktif(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {status === "loading" && (
          <div className="catalog-state loading">
            <p>Memuat katalog produk...</p>
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="catalog-state error">
            <h3>Katalog gagal dimuat</h3>
            <p>Periksa koneksi atau pastikan server Linkora sedang berjalan.</p>
            <button onClick={() => setPercobaan((nilai) => nilai + 1)}>
              Coba Lagi
            </button>
          </div>
        )}

        {/* Produk */}
        {status === "success" && (
          <div className="product-grid" ref={gridRef}>
            {hasil.length > 0 ? (
              hasil.map((item) => <KartuProduk key={item.id} produk={item} />)
            ) : (
              <div className="empty-state">
                <h3>Produk tidak ditemukan</h3>
                <p>Coba gunakan kata kunci atau kategori lainnya.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Kontak() {
  const pesan = encodeURIComponent(
    "Halo Linkora, saya ingin bertanya mengenai perlengkapan jaringan.",
  );

  return (
    <section className="container contact-section" id="kontak">
      <div className="contact-card reveal">
        <div>
          <div className="section-label">BUTUH BANTUAN?</div>
          <h2>Temukan perangkat sesuai kebutuhanmu.</h2>
          <p>
            Masih memiliki pertanyaan tentang produk? Hubungi Linkora untuk
            mendapatkan informasi lebih lanjut.
          </p>
        </div>

        <a
          className="button button-primary"
          href={`https://wa.me/${NOMOR_WHATSAPP}?text=${pesan}`}
          target="_blank"
          rel="noreferrer"
        >
          Hubungi melalui WhatsApp <Ikon nama="panah" ukuran={16} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a
          href="#"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            kembaliKeAtas();
          }}
        >
          Linkora
        </a>

        <p>
          Perlengkapan jaringan untuk setiap kebutuhan.
          <br />© 2026 Linkora. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}

function useEfekHalaman() {
  useEffect(() => {
    let vantaEffect;
    let lenis;
    let ticker;
    let observer;
    let animasiLottie = [];

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // VANTA NET
    const areaHero = document.getElementById("hero-network");

    if (
      !reduceMotion &&
      window.VANTA &&
      window.VANTA.NET &&
      window.THREE &&
      areaHero
    ) {
      try {
        vantaEffect = window.VANTA.NET({
          el: areaHero,
          THREE: window.THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 300,
          minWidth: 300,
          scale: 1,
          scaleMobile: 0.65,
          color: 0x8fb4e3,
          backgroundColor: 0x0c1b33,
          points: 9,
          maxDistance: 22,
          spacing: 19,
          showDots: true,
        });
      } catch (error) {
        console.warn("Efek jaringan tidak dapat dimuat:", error);
      }
    }

    // LENIS + GSAP
    if (!reduceMotion && window.Lenis && window.gsap) {
      try {
        lenis = new window.Lenis({
          duration: 1.05,
          smoothWheel: true,
          wheelMultiplier: 0.85,
          touchMultiplier: 1.1,
        });

        window.linkoraLenis = lenis;

        // Jalankan Lenis melalui GSAP ticker.
        ticker = (waktu) => lenis.raf(waktu * 1000);

        window.gsap.ticker.add(ticker);
        window.gsap.ticker.lagSmoothing(0);

        // Hubungkan Lenis dengan ScrollTrigger jika tersedia.
        if (window.ScrollTrigger) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          lenis.on("scroll", window.ScrollTrigger.update);
        }
      } catch (error) {
        console.warn("Efek gulir halus tidak dapat dimuat:", error);
      }
    }

    // SMOOTH SCROLL UNTUK SEMUA LINK
    function handleAnchorClick(e) {
      const targetLink = e.target.closest('a[href^="#"]');

      if (!targetLink || e.defaultPrevented) return;

      const href = targetLink.getAttribute("href");

      e.preventDefault();

      if (href === "#") {
        kembaliKeAtas();
        return;
      }

      const target = document.querySelector(href);

      if (!target) return;

      if (window.linkoraLenis) {
        window.linkoraLenis.scrollTo(target, {
          offset: -78,
          duration: 1.2,
        });
      } else {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }

    document.addEventListener("click", handleAnchorClick);

    // GSAP SCROLL ANIMATION
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);

        window.gsap.utils.toArray(".reveal").forEach((elemen) => {
          window.gsap.fromTo(
            elemen,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: elemen,
                start: "top 88%",
                once: true,
              },
            },
          );
        });
      } catch (error) {
        console.warn("Animasi gulir tidak dapat dimuat:", error);
        document.querySelectorAll(".reveal").forEach((elemen) => {
          elemen.style.opacity = "1";
          elemen.style.transform = "none";
        });
      }
    } else {
      document.querySelectorAll(".reveal").forEach((elemen) => {
        elemen.style.opacity = "1";
        elemen.style.transform = "none";
      });
    }

    // LOTTIE
    if (!reduceMotion && window.lottie) {
      const wadah = ["fitur-1", "fitur-2", "fitur-3"];

      wadah.forEach((id, index) => {
        const elemen = document.getElementById(id);
        if (!elemen) return;

        try {
          const animasi = window.lottie.loadAnimation({
            container: elemen,
            renderer: "svg",
            loop: true,
            autoplay: true,
            animationData: JSON.parse(JSON.stringify(ANIMASI_JARINGAN)),
          });

          animasiLottie.push(animasi);
        } catch (error) {
          console.warn("Ilustrasi animasi tidak dapat dimuat:", error);
        }
      });
    }

    // Penyegaran posisi animasi setelah halaman siap
    const refresh = () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    };

    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 900);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);

      if (ticker && window.gsap) {
        window.gsap.ticker.remove(ticker);
      }

      if (lenis) {
        lenis.destroy();
        window.linkoraLenis = null;
      }
      if (vantaEffect) vantaEffect.destroy();

      animasiLottie.forEach((animasi) => animasi.destroy());

      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }
    };
  }, []);
}

function App() {
  useEfekHalaman();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Fitur />
        <Katalog />
        <Kontak />
      </main>
      <Footer />
      <TombolKeAtas />
      <BottomTabBar />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
