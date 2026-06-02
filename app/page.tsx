import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          Ambition.
        </div>
        <nav className={styles.nav}>
          <Link href="#features" className={styles.navLink}>Why Us</Link>
          <Link href="#testimonials" className={styles.navLink}>Success Stories</Link>
          <Link href="#contact" className={styles.navLink}>Contact</Link>
        </nav>
        <Link href="#contact" className={styles.btnPrimary}>
          Enroll Now
        </Link>
      </header>

      {/* Hero Section */}
      <main className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroContent}>
          <h1 className={`${styles.title} animate-fade-in-up`}>
            Elevate your prep with <br />
            <span className="text-gradient">Ambition Classes.</span>
          </h1>
          <p className={`${styles.subtitle} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>
            Expert faculty, proven results, and a state-of-the-art digital portal to support you 24/7.
          </p>
          <div className={`${styles.actionGroup} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
            <Link href="#contact" className={styles.btnPrimary}>
              Book a Free Demo
            </Link>
            <Link href="#features" className={styles.btnSecondary}>
              Explore Features
            </Link>
          </div>
        </div>

        {/* Immersive Overlapping Visuals */}
        <div className={`${styles.heroVisuals} animate-fade-in-up`} style={{ animationDelay: '0.3s' }}>
          <div className={styles.mainImage}>
            <Image src="/hero.png" alt="Classroom at Ambition" layout="fill" priority />
          </div>
          <div className={`${styles.floatingCard1} animate-float`}>
            <Image src="/analytics.png" alt="Analytics UI" width={600} height={400} layout="responsive" />
          </div>
          <div className={`${styles.floatingCard2} animate-float`} style={{ animationDelay: '-3s' }}>
            <Image src="/video.png" alt="Video Player UI" width={600} height={400} layout="responsive" />
          </div>
        </div>
      </main>

      {/* Bento Box Features Section */}
      <section id="features" className={styles.features}>
        <h2 className={styles.sectionTitle}>The Ambition Edge</h2>
        
        <div className={styles.bentoGrid}>
          {/* Smart Analytics - Large Bento */}
          <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
            <h3 className={styles.bentoTitle}>Smart Analytics</h3>
            <p className={styles.bentoText}>
              Know exactly where you stand. Our mock tests simulate the real NTA interface and give you deep insights into accuracy and speed.
            </p>
            <div className={styles.bentoImageWrap}>
              <Image src="/analytics.png" alt="Mock Test Analytics" width={800} height={400} layout="responsive" />
            </div>
          </div>

          {/* Seamless Management - Small Bento */}
          <div className={styles.bentoCard} style={{ background: 'var(--color-accent)', color: '#fff' }}>
            <h3 className={styles.bentoTitle} style={{ color: '#fff' }}>Automated Reports</h3>
            <p className={styles.bentoText} style={{ color: 'rgba(255,255,255,0.8)' }}>
              Parents receive instant SMS updates on attendance and performance. No surprises.
            </p>
            <div style={{ marginTop: 'auto', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
              "Rahul scored 92% in Physics mock test. - Ambition Classes"
            </div>
          </div>

          {/* 24/7 Library - Small Bento */}
          <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
            <h3 className={styles.bentoTitle}>24/7 Resource Library</h3>
            <p className={styles.bentoText}>
              Missed a lecture? Access our exclusive library of HD video recordings and PDF notes anytime, anywhere.
            </p>
            <div className={styles.bentoImageWrap}>
              <Image src="/video.png" alt="Recorded Lecture" width={800} height={400} layout="responsive" />
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className={styles.testimonials}>
        <h2 className={styles.sectionTitle}>Success Stories</h2>
        <div className={styles.testimonialGrid}>
          <div className={styles.testimonialCard}>
            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
            <p className={styles.quote}>"The faculty here cleared concepts I've struggled with for months. Taking mock tests at home feels just like the real exam."</p>
            <p className={styles.author}>Vikram Sharma, AIR 420</p>
          </div>
          <div className={styles.testimonialCard}>
            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
            <p className={styles.quote}>"Best coaching in the area. The teachers actually care, and accessing notes and recorded lectures online makes revision seamless."</p>
            <p className={styles.author}>Priya Patel, State Topper</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={`${styles.contactGlass} glass-panel`}>
          <h2 className={styles.sectionTitle} style={{ marginBottom: '1rem' }}>Ready to Ace Your Exams?</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
            Leave your details below and our counseling team will get back to you.
          </p>
          
          <form style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left' }}>
            <input type="text" placeholder="Full Name" className={styles.input} />
            <input type="tel" placeholder="Phone Number" className={styles.input} />
            <select className={styles.input} style={{ color: 'var(--color-text-muted)' }}>
              <option value="">Select Target Exam</option>
              <option value="jee">JEE Main / Advanced</option>
              <option value="neet">NEET</option>
              <option value="cuet">CUET / Boards</option>
            </select>
            <button type="button" className={styles.btnPrimary} style={{ width: '100%', marginTop: '1rem' }}>
              Request Callback
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Ambition Coaching Classes. All rights reserved.</p>
      </footer>
    </div>
  );
}
