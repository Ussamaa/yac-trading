import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="text-white relative z-20 bg-transparent">
      <nav className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-3 items-center">
          <Link to="/" className="flex items-center justify-start">
            <img src="/logo/no-back.webp" alt="YAC Trading" className="h-12" />
          </Link>
          
          <div 
            className="flex items-center rounded-[15px] border border-white/10 px-[30px] py-[15px] bg-[#121212]/30 backdrop-blur-md justify-self-center"
            style={{
              boxShadow: 'inset 0 0 20px 2px rgba(204, 203, 203, 0.06)'
            }}
          >
            <Link to="/trading" className="font-eina-regular text-[17px] text-white hover:text-gray-300">
              Trading
            </Link>
            <span className="w-[60px]"></span>
            <Link to="/about" className="font-eina-regular text-[17px] text-white hover:text-gray-300">
              About Us
            </Link>
            <span className="w-[60px]"></span>
            <Link to="/faq" className="font-eina-regular text-[17px] text-white hover:text-gray-300">
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-4 justify-end">
            <Link 
              to="/login" 
              className="font-eina-regular text-white px-[21px] py-[15px] border border-[#F2AD43] rounded-[10px] hover:bg-[#F2AD43] hover:text-black transition-colors"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="font-eina-semibold text-black px-[21px] py-[15px] bg-[#F2AD43] rounded-[10px] hover:bg-[#d99a3a] transition-colors"
            >
              Trade Now
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
