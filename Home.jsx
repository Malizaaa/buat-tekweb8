import './Home.css'

function Home() {
  return (
    <div>
      {/* HERO */}
      <section id="home" className="home">
        <div className="avatar">RM</div>
        <h1>Rizka Maliza</h1>
        <p>Mahasiswa Sistem Informasi</p>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <h2>Tentang Saya</h2>
        <p>
          Hi! saya adalah mahasiswa Sistem Informasi semester 3 yang 
          sedang memahami serta belajar lebih jauh mengenai jurusan saya.
        </p>
      </section>

      {/* HOBBY */}
<section id="hobby" className="hobby">
  <h2>Hobby Saya</h2>

  <div className="hobby-row">
    <div className="hobby-card">
      <span> </span>
      <h3>Jajan</h3>
    </div>

    <div className="hobby-card">
      <span> </span>
      <h3>Jalan-jalan</h3>
    </div>

    <div className="hobby-card">
      <span> </span>
      <h3>Nonton</h3>
    </div>

    <div className="hobby-card">
      <span> </span>
      <h3>Main Roblox</h3>
    </div>
  </div>
</section>


      {/* PROJECT */}
      <section id="project" className="project">
        <h2>Project Saya</h2>

        <div className="project-list">
          <div className="project-card">
            <h3>Website Portofolio React</h3>
            <p>
              Website portofolio pribadi menggunakan React sebagai tugas
              praktikum Teknologi Web.
            </p>
            <a
              href="https://github.com/Malizaaa/2400016063-RizkaMaliza-A"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat di GitHub
            </a>
          </div>

          <div className="project-card">
            <h3>Praktikum Teknologi Web</h3>
            <p>
              Kumpulan tugas praktikum React dan CSS dalam satu repository.
            </p>
            <a
              href="https://github.com/Malizaaa/2400016063-RizkaMaliza-A"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat di GitHub
            </a>
          </div>

          <div className="project-card">
            <h3>Website Profil Mahasiswa</h3>
            <p>
              Website profil sederhana berisi data diri, project, dan kontak.
            </p>
            <a
              href="https://github.com/Malizaaa/2400016063-RizkaMaliza-A"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat di GitHub
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>Email: 2400016063@webmail.uad.ac.id</p>
        <p>
          Instagram:{' '}
          <a
            href="https://www.instagram.com/iizkkaa?igsh=MWY1aXVpeTI0YmJ4dA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            @iizkkaa
          </a>
        </p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Rizka Maliza</p>
      </footer>
    </div>
  )
}

export default Home
