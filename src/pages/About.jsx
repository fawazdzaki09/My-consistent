function About() {
  return (
    <section className="foundation-card about-card">
      <span className="status-pill">My Consistent</span>
      <h2>Membangun kebiasaan positif</h2>
      <p>
        My Consistent membantu pengguna mencatat kebiasaan, memantau
        konsistensi, dan mengevaluasi progres secara sederhana.
      </p>

      <div className="about-feature-grid">
        <article><strong>01</strong><span>Kelola rutinitas harian</span></article>
        <article><strong>02</strong><span>Jejak Konsistensi &amp; target mingguan</span></article>
        <article><strong>03</strong><span>Bangun streak konsisten</span></article>
      </div>

      <p className="about-note">
        Data tersimpan secara lokal di browser melalui localStorage, sehingga tetap tersedia setelah halaman direfresh.
      </p>
    </section>
  );
}

export default About;
