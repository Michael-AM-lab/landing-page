
import Link from "next/link";
import Image from "next/image";
import SiteNavigation from "../components/site-navigation";

export default function Home() {
  return (
    <>
      <SiteNavigation home />

      <main className="hero">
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

          <Link href="about/who-we-are" className="read-more">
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
           Painted Dog Conservation is a Zimbabwean non-profit organisation dedicated to protecting one of Africa's most endangered carnivores: the African painted dog (Lycaon pictus). Its work grew from research in Hwange National Park, where conservationists recognised the serious threats facing painted dogs, including snaring, road accidents and human-wildlife conflict. What began as a research initiative developed into a broader conservation effort focused on protecting these remarkable animals and their natural habitats.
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

   

    <h2>A WORLD WORTH
    GETTING TO KNOW</h2>

    <p className="video-description">
      Discover the extraordinary lives of African
      painted dogs. Explore their natural habitats,
      behaviour and the conservation efforts dedicated
      to protecting this remarkable species.
    </p>

    <div className="main-video">
      <iframe
        src="https://www.youtube-nocookie.com/embed/TPqilPTfoHg"
        title="African painted dog video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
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

{/* FOOTER */}

<footer className="site-footer" id="footer">

  <div className="footer-column footer-brand">
    <Link href="/" className="footer-logo">
      <Image
        src="/pdglogo3.png"
        alt="Painted Dog Conservation"
        width={130}
        height={55}
      />
    </Link>
    <p>Protecting painted dogs and the wild places they call home.</p>
  </div>

  <div className="footer-column footer-navigation">

    <h3>EXPLORE</h3>

    <div className="footer-links">
      <Link href="/">Home</Link>
      <a href="#about">About Us</a>
      <a href="#video">Wildlife Videos</a>
      <a href="#donate">Donations</a>
    </div>

    <p className="footer-copyright">
      © 2026 Painted Dog Conservation. All rights reserved.
    </p>

  </div>

  <div className="footer-column footer-social">

    <h3>FOLLOW US</h3>

    <div className="social-icons">

      <a href="https://www.facebook.com/"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="Facebook">f</a>

      <a href="https://www.instagram.com/"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="Instagram">◎</a>

      <a href="https://www.youtube.com/"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="YouTube">▶</a>

      <a href="https://www.tiktok.com/"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="TikTok">♪</a>

    </div>

  </div>

</footer>



    </>
  );
}

