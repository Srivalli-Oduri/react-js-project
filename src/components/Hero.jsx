import { HERO_IMAGE } from '../data/craveKartData'

export default function Hero({
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearchSubmit()
  }

  return (
    <section className="hero" id="home">
      <div className="row align-items-center g-4 g-lg-5 hero-container">
        <div className="col-md-6 hero-content">
          <p className="subtitle">
            <i className="fa-solid fa-bolt" /> FAST AND FRESH DELIVERY
          </p>
          <h1>
            Delicious Food
            <br />
            <span>Delivered To You</span>
          </h1>
          <p className="hero-description">
            Discover your favourite food and enjoy delicious meals delivered
            fresh to your doorstep.
          </p>

          <form className="search-box input-group" onSubmit={handleSubmit}>
            <span className="input-group-text bg-transparent border-0 p-0">
              <i className="fa-solid fa-magnifying-glass" />
            </span>
            <input
              type="text"
              className="form-control border-0 shadow-none"
              placeholder="Search your favourite food"
              value={searchInput}
              onChange={(e) => onSearchInputChange(e.target.value)}
            />
            <button type="submit" className="btn ck-search-btn">
              Search
            </button>
          </form>

          <a href="#popular" className="btn primary-btn">
            Order Now <i className="fa-solid fa-arrow-right" />
          </a>

          <div className="hero-features">
            <span>
              <i className="fa-solid fa-clock" /> Quick Delivery
            </span>
            <span>
              <i className="fa-solid fa-leaf" /> Fresh Food
            </span>
          </div>
        </div>

        <div className="col-md-6 hero-image-wrap">
          <img
            src={HERO_IMAGE}
            alt="Delicious Pizza"
            className="hero-image img-fluid"
          />
          <div className="rating-card">
            <i className="fa-solid fa-star" />
            <div>
              <strong>4.9/5</strong>
              <small>Customer Rating</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
