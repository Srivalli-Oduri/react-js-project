export default function Footer() {
  return (
    <footer>
      <div className="row g-4 footer-container m-0">
        <div className="col-6 col-lg-4 footer-column">
          <a href="#home" className="logo">
            <i className="fa-solid fa-utensils" />
            Crave<span>Kart</span>
          </a>
          <p>
            Delicious food delivered to your doorstep. Bringing good food and
            happy moments together.
          </p>
          <div className="social-icons">
            <a href="#home" aria-label="Instagram">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href="#home" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a href="#home" aria-label="X Twitter">
              <i className="fa-brands fa-x-twitter" />
            </a>
          </div>
        </div>

        <div className="col-6 col-lg-2 footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
          <a href="#popular">Popular Food</a>
        </div>

        <div className="col-6 col-lg-3 footer-column">
          <h3>Contact Us</h3>
          <p>
            <i className="fa-solid fa-phone" /> +91 98765 43210
          </p>
          <p>
            <i className="fa-solid fa-envelope" /> hello@cravekart.com
          </p>
          <p>
            <i className="fa-solid fa-location-dot" /> India
          </p>
        </div>

        <div className="col-6 col-lg-3 footer-column">
          <h3>Opening Hours</h3>
          <p>Monday - Saturday</p>
          <p>9:00 AM - 10:00 PM</p>
          <p>Sunday - 10:00 AM - 9:00 PM</p>
        </div>
      </div>

      <div className="copyright">© 2026 CraveKart. All Rights Reserved.</div>
    </footer>
  )
}
