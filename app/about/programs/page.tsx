const conservationCards = [
  {
    title: "Rehabilitation & Release",
    image: "/rehab.jpg",
    
  },
  {
    title: "Anti-poaching units",
    image: "/anti.jpeg",
    
    
    
  },
  {
    title: "Pack monitering",
    image: "/monit.jpg",
    
  }
];

export default function ProgramsPage() {
  return (
    <>
      <article className="about-topic-page">
        <p className="about-topic-eyebrow">PROTECTING WILDLIFE</p>
        <h1>Our Programs</h1>
        <p className="about-topic-intro">
          Around a century ago, there were roughly half a million painted dogs
          in Africa. Today the species has been decimated and entirely wiped
          out in two-thirds of the countries it used to call home. We’ve been
          working to protect the local painted dog population here in Zimbabwe
          for over two decades.
          <br />
          There are a few key ways in which we try to conserve and protect the
          species.
        </p>
      </article>

      <section className="explore-section" aria-label="Conservation programs">
        <div className="explore-cards">
          {conservationCards.map((card, index) => (
            <article
              className={`explore-card card-${index + 1}`}
              key={card.title}
              style={{ backgroundImage: `url("${card.image}")` }}
            >
              <div className="explore-overlay">
                <div className="explore-content">
                  <h3>{card.title}</h3>
                  
                  
                </div>

                
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-container">
         

          <div className="about-line" />

          <h2 className="about-title">ANTI-POACHING</h2>

          <div className="about-line" />

          <p className="about-description">
          Snares used for poaching are one of the key threats facing the painted dogs today. Zimbabwe's economy has been struggling and this has increased illegal hunting of wildlife to sell for profit as bushmeat. This impacts many species, but the painted dogs are particularly vulnerable because they cover relatively huge distances each day compared to most species and consequently encounter many more snares.<br/> To combat this, we employ scouts (both male and female) in our Anti-Poaching Unit. These highly trained scouts work closely with the Zimbabwe Parks & Wildlife Management Authority and Forestry Commission patrolling areas bordering Hwange National Park on a daily basis. Since 2001, we have collected more than 30,000 snares enough to kill roughly 3,000 animals and have managed to keep poaching within the area under reasonable control.         </p>

          <p className="about-secondary">
           “I really can't overstate how important these units are. Poaching is still rife throughout Zimbabwe, especially within and around Hwange National Park. The death of a single painted dog can BE the difference between a pack surviving and a family falling apart.” — Peter Blinston
          </p>

         
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-container">
         

          <div className="about-line" />

          <h2 className="about-title">OUR REHABILITATION FACILITY</h2>

          <div className="about-line" />

          <p className="about-description">
         In 2002, we opened the PDC Rehabilitation Facility. This facility has eight different enclosures plus a veterinary clinic and allows us to house and care for injured, sick or orphaned painted dogs with minimal handling until they recover enough to rejoin their families in the wild. We also use the facility to house painted dog packs that are at risk from hostile landowners and other threats, keeping them safe while we find them a new permanent home elsewhere in Zimbabwe. <br />Using the Rehabilitation Facility we keep painted dog numbers up, ensure the safety of threatened packs and educate the public via organised visits to try to improve perception of the painted dogs.
          </p>
          <p className="about-secondary">
           “Our ethos is to reduce the painted dogs suffering as far as possible, and give injured painted dogs the opportunity to recover without fear of being vulnerable in the wild, or becoming a burden on their pack. Whenever, wherever, and however we can help, we do.” — PETER BLINSTON
          </p>

         
        </div>
      </section>

       <section className="about-section" id="about">
        <div className="about-container">
         

          <div className="about-line" />

          <h2 className="about-title">PACK MONITORING</h2>

          <div className="about-line" />

          <p className="about-description">
            A deep understanding of the painted dogs underpins everything we do. To this end we monitor painted dog packs using state of the art radio collars to track their behaviour and hunting patterns, identify any causes of injury or death, and keep a close eye on packs we deem particularly vulnerable or in unsafe areas. This data is compiled into a digital identity register for our painted dogs—complete with photo IDs—that locals, tourists, and members of the public have helped us to build and expand.<br />We take samples of blood, faeces, and tissue for DNA analysis and to screen for infectious diseases or parasites, and use the results to develop future management plans.
          </p>
          <p className="about-secondary">
          “This has a positive knock-on effect: when painted dogs are collared and tracked we can control, manage and understand them better, which in turn relieves the stress and fear of any landowners perceiving them as a pest or threat, and helps to stop the spread of misinformation.”
          </p>

         
        </div>
      </section>
    </>
  );
}
