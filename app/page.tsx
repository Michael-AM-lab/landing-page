
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="hero">
        <nav className="navbar">
          <Link href="/" className="logo">
            <Image
              src="/pdglogo3.png"
              alt="Paintedog logo"
              width={120}
              height={50}
              priority
            />
          </Link>

          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="#about">About</Link>
            <Link href="#location">Location</Link>
          </div>

          <div className="nav-actions">
            <Link href="/signup" className="donate-button">
              Sign Up
            </Link>
          </div>
        </nav>

        <section className="hero-content">
          <p className="eyebrow">PROTECTING THE </p>

          <h1>
            PAINTED
            <span className="outlined-text">DOG</span>
          </h1>

          <p className="hero-description">
            Painted dogs are one of the most endangered species in the whole of
            Africa.
          </p>

          <Link href="#about" className="read-more">
            Read More <span>→</span>
          </Link>
        </section>
      </main>

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-logo">
            <img src="/pdglogo3.png" alt="Painted Dog logo" />
          </div>

          <div className="about-line" />

          <h2 className="about-title">THE STORY BEHIND PAINTED DOGS</h2>

          <div className="about-line" />

          <p className="about-description">
            Africa is home to some of the world&apos;s most extraordinary
            wildlife and natural landscapes. From the vast savannas to the
            diverse ecosystems, every species plays an important role in
            maintaining the balance of nature. Painted Dogs is a platform
            dedicated to exploring, understanding and appreciating the
            incredible wildlife that surrounds us.
          </p>

          <p className="about-secondary">
            Discover the animals, explore their habitats and learn why
            protecting our natural heritage matters.
          </p>

          <div className="about-gallery">
            <img src="/Playtime.jpg" alt="African wildlife" />
            <img src="/image-asset.jpeg" alt="Wildlife in nature" />
            <img src="/image-asset 2.jpeg" alt="African painted dogs" />
            <img src="/image-asset (1).jpeg" alt="African landscape" />
          </div>
        </div>
      </section>


{/* WILDLIFE VIDEO SECTION */}

<section className="video-section" id="video">

  <div className="video-container">

   

    <h2>LIFE IN THE WILD</h2>

    <p className="video-description">
      Discover the extraordinary lives of African
      painted dogs. Explore their natural habitats,
      behaviour and the conservation efforts dedicated
      to protecting this remarkable species.
    </p>

    <div className="main-video">
      <video
        controls
        poster="/thumb1.jpg"
        preload="metadata"
      >
        <source
          src="/vid.mp4"
          type="video/mp4"
        />
        Your browser does not support video playback.
      </video>
    </div>

    <div className="video-thumbnails">

      <img
        src="/thumb2.jpg"
        alt="Painted dog portrait"
      />

      <img
        src="/thumb3.jpg"
        alt="Painted dog pack"
      />

      <img
        src="/thumb1.jpg"
        alt="Painted dog in its habitat"
      />

    </div>

  </div>

 </section>


{/* DONATIONS SECTION */}

<section className="donation-section" id="donate">

  <div className="donation-container">

   

    <h2>PROTECT WHAT MATTERS</h2>

    <p className="donation-intro">
      The future of African painted dogs depends on
      conservation efforts and people who care.
      Your support can help protect these remarkable
      animals and the habitats they call home.
    </p>

    <div className="donation-content">

      <div className="donation-image">
        <img
          src="/dog+4.jpg"
          alt="African painted dogs in their natural habitat"
        />

        <div className="donation-image-caption">
          <span>THE FUTURE IS WORTH PROTECTING</span>
        </div>
      </div>

      <div className="donation-message">

        <p className="donation-small-title">
          YOUR SUPPORT MATTERS
        </p>

        <h3>
          Every contribution
          <span> counts.</span>
        </h3>

        <p>
          Support wildlife conservation through
          initiatives that protect painted dogs,
          strengthen communities and preserve
          natural habitats.
        </p>

        <a
          href="https://www.painteddog.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="donation-button"
        >
          SUPPORT THE CAUSE
          <span>→</span>
        </a>

      </div>

    </div>

    

  </div>

</section>


    </>
  );
}

