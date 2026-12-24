import { FILTER_OPTIONS, FOOD_ITEMS } from '../data/craveKartData'

export default function PopularFood({
  activeCategory,
  searchQuery,
  likedIds,
  cartIds,
  onFilterChange,
  onToggleLike,
  onAddToCart,
}) {
  const filteredFoods = FOOD_ITEMS.filter((food) => {
    if (searchQuery.trim() !== '') {
      return food.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    }
    return activeCategory === 'All' || food.category === activeCategory
  })

  return (
    <section className="popular section" id="popular">
      <div className="section-heading">
        <p className="subtitle">TASTY AND FRESH</p>
        <h2>Popular Food</h2>
        <p>Discover our delicious and popular dishes</p>
      </div>

      <div className="filter-buttons d-flex justify-content-center flex-wrap">
        {FILTER_OPTIONS.map((filter) => {
          const isActive = searchQuery.trim() === '' && activeCategory === filter
          return (
            <button
              key={filter}
              type="button"
              className={`btn filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => onFilterChange(filter)}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="row row-cols-2 row-cols-md-3 g-3 g-md-4 food-container">
        {filteredFoods.map((food) => {
          const isLiked = likedIds.includes(food.id)
          const isAdded = cartIds.includes(food.id)
          return (
            <div className="col" key={food.id}>
              <div className="card food-card h-100">
                <div className="food-image">
                  <img src={food.image} alt={food.name} />
                  <button
                    type="button"
                    className={`heart-btn ${isLiked ? 'liked' : ''}`}
                    aria-label={`Favorite ${food.name}`}
                    onClick={() => onToggleLike(food.id)}
                  >
                    <i
                      className={`${
                        isLiked ? 'fa-solid' : 'fa-regular'
                      } fa-heart`}
                    />
                  </button>
                </div>
                <div className="card-body food-details d-flex flex-column">
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                  <div className="food-bottom mt-auto">
                    <h4 className="m-0">₹{food.price}</h4>
                    <button
                      type="button"
                      className={`btn add-btn ${isAdded ? 'added' : ''}`}
                      onClick={() => onAddToCart(food)}
                    >
                      {isAdded ? (
                        <>
                          <i className="fa-solid fa-check" /> Added
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-plus" /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredFoods.length === 0 && (
        <p className="no-results">No food items found.</p>
      )}
    </section>
  )
}
