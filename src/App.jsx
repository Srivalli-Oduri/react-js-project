import { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import About from './components/About'
import PopularFood from './components/PopularFood'
import Offer from './components/Offer'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import CartModal from './components/CartModal'
import Toast from './components/Toast'
import './App.css'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [cart, setCart] = useState([])
  const [likedIds, setLikedIds] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toastState, setToastState] = useState({ message: '', visible: false })
  const toastTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const showToast = (message) => {
    setToastState({ message, visible: true })
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }))
    }, 2500)
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleOpenLogin = () => {
    if (isLoggedIn) {
      showToast('You are already logged in.')
    } else {
      setIsLoginOpen(true)
    }
  }

  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    setIsLoginOpen(false)
    showToast('Login successful!')
  }

  const handleAddToCart = (food) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === food.id)
      if (existing) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...food, quantity: 1 }]
    })
  }

  const handleChangeQuantity = (foodId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === foodId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const handleToggleLike = (foodId) => {
    setLikedIds((prev) =>
      prev.includes(foodId)
        ? prev.filter((id) => id !== foodId)
        : [...prev, foodId]
    )
  }

  const handleSelectCategory = (category) => {
    setSearchQuery('')
    setActiveCategory(category)
  }

  const handleSearchSubmit = () => {
    setSearchQuery(searchInput)
    const popularEl = document.getElementById('popular')
    if (popularEl) {
      popularEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty!')
    } else {
      showToast('Your order is ready for checkout!')
      setIsCartOpen(false)
    }
  }

  return (
    <>
      <Header
        totalItems={totalItems}
        onOpenLogin={handleOpenLogin}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
        />

        <Categories onSelectCategory={handleSelectCategory} />

        <About />

        <PopularFood
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          likedIds={likedIds}
          cartIds={cart.map((item) => item.id)}
          onFilterChange={handleSelectCategory}
          onToggleLike={handleToggleLike}
          onAddToCart={handleAddToCart}
        />

        <Offer />

        <Testimonials />
      </main>

      <Footer />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <CartModal
        isOpen={isCartOpen}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onChangeQuantity={handleChangeQuantity}
        onCheckout={handleCheckout}
      />

      <Toast message={toastState.message} visible={toastState.visible} />
    </>
  )
}
