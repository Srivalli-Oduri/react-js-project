import { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data/craveKartData'

function getVisibleCards() {
  if (typeof window !== 'undefined' && window.innerWidth <= 700) {
    return 1
  }
  return 3
}

export default function Testimonials() {
  const [currentReview, setCurrentReview] = useState(0)
  const [translateX, setTranslateX] = useState(0)
  const firstCardRef = useRef(null)

  useEffect(() => {
    const updatePosition = () => {
      const visibleCards = getVisibleCards()
      const maxIndex = TESTIMONIALS.length - visibleCards
      const clampedIndex = Math.min(Math.max(currentReview, 0), maxIndex)
      if (clampedIndex !== currentReview) {
        setCurrentReview(clampedIndex)
        return
      }
      if (firstCardRef.current) {
        const cardWidth = firstCardRef.current.offsetWidth + 22
        setTranslateX(clampedIndex * cardWidth)
      }
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    return () => window.removeEventListener('resize', updatePosition)
  }, [currentReview])

  const handleNext = () => {
    const maxIndex = TESTIMONIALS.length - getVisibleCards()
    setCurrentReview((prev) => (prev + 1 > maxIndex ? 0 : prev + 1))
  }

  const handlePrev = () => {
    const maxIndex = TESTIMONIALS.length - getVisibleCards()
    setCurrentReview((prev) => (prev - 1 < 0 ? maxIndex : prev - 1))
  }

  const handleDotClick = (index) => {
    const maxIndex = TESTIMONIALS.length - getVisibleCards()
    setCurrentReview(Math.min(index, maxIndex))
  }

  const dotsCount = 3

  return (
    <section className="testimonials section" id="testimonials">
      <div className="section-heading">
        <p className="subtitle">CUSTOMER STORIES</p>
        <h2>What Our Customers Say</h2>
        <p>Real experiences from our happy food lovers.</p>
      </div>

      <div className="carousel-container">
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Previous review"
          onClick={handlePrev}
        >
          <i className="fa-solid fa-chevron-left" />
        </button>

        <div className="carousel-wrapper">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${translateX}px)` }}
          >
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.id}
                ref={idx === 0 ? firstCardRef : null}
                className="card testimonial-card"
              >
                <div className="testimonial-top">
                  <div className="customer-profile">
                    <img src={item.avatar} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <span>{item.role}</span>
                    </div>
                  </div>
                  <i className="fa-solid fa-quote-right quote-icon" />
                </div>
                <div className="stars">★★★★★</div>
                <p className="review-text">{item.quote}</p>
                <div className="verified">
                  <i className="fa-solid fa-circle-check" /> Verified Customer
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="carousel-arrow"
          aria-label="Next review"
          onClick={handleNext}
        >
          <i className="fa-solid fa-chevron-right" />
        </button>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: dotsCount }).map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Slide ${index + 1}`}
            className={
              index === Math.min(currentReview, dotsCount - 1) ? 'active' : ''
            }
            onClick={() => handleDotClick(index)}
          />
        ))}
      </div>
    </section>
  )
}
