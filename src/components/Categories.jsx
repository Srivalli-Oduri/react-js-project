import { CATEGORIES } from '../data/craveKartData'

export default function Categories({ onSelectCategory }) {
  return (
    <section className="categories section" id="categories">
      <div className="section-heading">
        <p className="subtitle">WHAT ARE YOU CRAVING?</p>
        <h2>Explore Food Categories</h2>
        <p>Choose your favourite food category</p>
      </div>

      <div className="row row-cols-2 row-cols-sm-3 row-cols-lg-5 g-3 g-md-4 category-container">
        {CATEGORIES.map((category) => (
          <div className="col" key={category.name}>
            <a
              href="#popular"
              className="card category-card h-100 text-decoration-none"
              onClick={() => onSelectCategory(category.name)}
            >
              <i className={category.icon} />
              <h3>{category.name}</h3>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
