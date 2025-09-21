import { Link } from 'react-router-dom'

const Button = ({ to, onClick, children, variant = "primary", className = "" }) => {
  const baseClass = variant === "primary" ? "btn-primary" : "bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors duration-200"
  
  if (to) {
    return (
      <Link to={to} className={`inline-block ${baseClass} ${className}`}>
        {children}
      </Link>
    )
  }
  
  return (
    <button onClick={onClick} className={`${baseClass} ${className}`}>
      {children}
    </button>
  )
}

export default Button
