import { useState } from 'react'

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (email !== '' && password.length >= 4) {
      onLoginSuccess()
      setEmail('')
      setPassword('')
    }
  }

  return (
    <div
      className="modal fade show d-block ck-modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog modal-dialog-centered ck-modal-dialog">
        <div className="modal-content ck-modal border-0">
          <button
            type="button"
            className="close-btn"
            aria-label="Close login modal"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <div className="modal-icon">
            <i className="fa-solid fa-user" />
          </div>
          <h2>Welcome Back!</h2>
          <p className="ck-modal-subtitle">
            Please login to continue your order.
          </p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="loginEmail" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="loginEmail"
              className="form-control shadow-none"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="loginPassword" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="loginPassword"
              className="form-control shadow-none"
              placeholder="Enter your password"
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="btn primary-btn login-submit">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
