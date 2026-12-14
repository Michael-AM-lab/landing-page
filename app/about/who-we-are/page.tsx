import Link from "next/link";

export default function WhoWeArePage() {
  return (
    <>
      <article className="about-topic-page">
        <p className="about-topic-eyebrow">ABOUT PAINTED DOG CONSERVATION</p>
        <h1>Who We Are</h1>
        <p className="about-topic-intro">
          Painted Dog Conservation is dedicated to protecting African painted
          dogs and the wild landscapes they depend on.
        </p>
        <p>
          We want more people to discover the importance of painted dogs and
          understand how conservation helps wildlife and the natural world. This
          site brings together stories, information, and ways to get involved.
        </p>
      </article>

      <section className="story-section" id="our-story">
        <div className="story-container">
          <div className="story-heading">
            <h2>Our Story</h2>
            <span />
          </div>

          <div className="story-content">
            <div className="story-text">
              <p>
                Painted Dog Conservation was established in Zimbabwe to protect
                the endangered African painted dog and preserve its natural
                habitat. Through wildlife research, anti-poaching efforts,
                community education and conservation programmes, the
                organisation works to ensure these remarkable animals have a
                future in the wild.
              </p>

              <Link href="/#video" className="story-button">
                Discover Our Work
              </Link>
            </div>

            <div className="story-gallery">
              <div className="story-image image-one">
                <img
                  src="/Dog+4.jpg"
                  alt="African painted dog resting in its habitat"
                />
              </div>

              <div className="story-image image-two">
                <img
                  src="/Playtime.jpg"
                  alt="Painted dogs playing in the wild"
                />
              </div>

              <div className="story-image image-three">
                <img
                  src="/image-asset.jpeg"
                  alt="Conservation team and community members"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

<section className="mission-vision-section">

  {/* MISSION CARD */}

  <div className="mv-card mission-card">

    <div className="mv-image mission-image">
      <img src="/playtime.jpg" alt="African painted dog" />
    </div>

    <div className="mv-content">
      <h2>Mission</h2>
      <p>
         Our mission is to protect and increase the range and numbers of painted dogs. 
      </p>
    </div>

  </div>

  {/* VISION CARD */}

  <div className="mv-card vision-card">

    <div className="mv-content">
      <h2>Vision</h2>
      <p>
        A future where African painted dogs thrive
        in their natural habitats, biodiversity is
        protected and communities live in harmony
        with wildlife.
      </p>
    </div>

    <div className="mv-image vision-image">
      <img src="/image-asset.jpeg" alt="Painted dogs in the wild" />
    </div>

  </div>

</section>

    </>
  );
}
