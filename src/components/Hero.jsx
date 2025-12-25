import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center relative z-10 pb-12">
      <div className="flex flex-col items-center text-center px-4 max-w-4xl mb-16">
        {/* Growth Tag */}
        <div 
          className="px-6 py-2 rounded-full border border-[#F2AD43]/30 bg-[##24211B] mb-8"
          style={{
            boxShadow: 'inset 0 0 15px 3px rgba(242, 173, 67, 0.2)'
          }}
        >
          <span className="font-eina-regular text-[13px] text-white tracking-wider">
            GROWTH STARTS HERE
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="font-eina-bold text-[70px] text-white leading-tight mb-6">
          Build Your Wealth, One Trade At A Time.
        </h1>

        {/* Hero Description */}
        <p className="font-eina-bold text-[15px] text-white/70 mb-8 max-w-2xl">
          From Your First Share To Your Thousandth, Our Seamless Interface Makes Every Step Of Your Financial Journey Feel Effortless.
        </p>

        {/* CTA Button */}
        <Link 
          to="/register"
          className="font-eina-regular text-[15px] text-black bg-white px-8 py-4 rounded-[10px] hover:bg-gray-200 transition-colors"
        >
          Access The Markets
        </Link>

        {/* Social Proof */}
        
      </div>

      {/* Dashboard Preview */}
      <div className="w-full max-w-6xl px-4">
        <img 
          src="/comps/dashboard.png" 
          alt="Dashboard Preview" 
          className="w-full h-auto"
        />
      </div>
    </section>
  )
}
