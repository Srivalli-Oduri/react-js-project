export default function Toast({ message, visible }) {
  return (
    <div className={`ck-toast ${visible ? 'show' : ''}`} role="status">
      <i className="fa-solid fa-circle-check" />
      <span>{message}</span>
    </div>
  )
}
