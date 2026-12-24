import { OFFER_IMAGE } from '../data/craveKartData'

export default function Offer() {
  return (
    <section className="offer">
      <div className="row align-items-center justify-content-between g-4 w-100 mx-0">
        <div className="col-md-7 offer-content">
          <p className="subtitle">LIMITED TIME OFFER</p>
          <h2>
            Get 20% OFF on your
            <br />
            First Order!
          </h2>
          <p>
            Use Coupon Code: <strong>CRAVE20</strong>
          </p>
          <a href="#popular" className="btn offer-btn">
            Order Now
          </a>
        </div>
        <div className="col-md-5 d-flex justify-content-md-end justify-content-center">
          <div className="offer-image">
            <img src={OFFER_IMAGE} alt="Pizza Offer" />
          </div>
        </div>
      </div>
    </section>
  )
}
