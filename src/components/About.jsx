import { ABOUT_MAIN_IMAGE, ABOUT_SMALL_IMAGE } from '../data/craveKartData'

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="row align-items-center g-4 g-lg-5 about-container mx-auto">
        <div className="col-md-6">
          <div className="about-images">
            <div className="about-main-image">
              <img src={ABOUT_MAIN_IMAGE} alt="Delicious grilled food" />
            </div>
            <div className="experience-badge">
              <h2>100%</h2>
              <p>Fresh &amp; tasty</p>
            </div>
            <div className="about-small-image">
              <img src={ABOUT_SMALL_IMAGE} alt="Fresh healthy food" />
            </div>
          </div>
        </div>

        <div className="col-md-6 about-content">
          <p className="about-subtitle">ABOUT CRAVEKART</p>
          <h2>
            Good Food,
            <br />
            <span>Happy Moments</span>
          </h2>
          <p className="about-description">
            CraveKart makes ordering your favorite food simple, quick and
            convenient.
          </p>
          <p className="about-description">
            From delicious meals to doorstep delivery, we bring great food and
            happy moments together. Discover tasty choices made to satisfy every
            craving.
          </p>
          <a href="#popular" className="btn about-button">
            Explore Food <i className="fa-solid fa-arrow-right" />
          </a>
          <div className="about-features">
            <span>
              <i className="fa-solid fa-circle-check" /> Fresh ingredients
            </span>
            <span>
              <i className="fa-solid fa-circle-check" /> Quick delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
