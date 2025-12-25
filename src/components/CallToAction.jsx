import { Link } from 'react-router-dom'

export default function CallToAction() {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div 
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #2c2b1eff 0%, #1a1a1a 50%, #121212 100%)'
          }}
        >
          {/* Gradient Overlay */}
          <div 
            className="absolute inset-0 opacity-40"
            style={{
              background: 'radial-gradient(circle at 30% 50%, rgba(242, 173, 67, 0.15) 0%, transparent 50%)'
            }}
          ></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center min-h-[400px] p-12 lg:p-16">
            
            {/* Left Side - Content */}
            <div className="flex flex-col justify-center">
              <h2 className="font-eina-bold text-[48px] text-white leading-tight mb-4">
                Experience Real-Time Market Execution
              </h2>
              
              <p className="font-eina-regular text-[16px] text-white/70 mb-8 max-w-lg">
                Access live market data, execute trades instantly, and manage your portfolio with institutional-grade tools.
              </p>

              <Link 
                to="/register"
                className="font-eina-regular text-[15px] text-black bg-white px-8 py-4 rounded-[10px] hover:bg-gray-200 transition-colors w-fit"
              >
                Get Started
              </Link>
            </div>

            {/* Right Side - Visual */}
            <div className="flex items-center justify-center lg:justify-end">
              <img 
                src="/comps/mountain.webp" 
                alt="Trading Success" 
                className="w-full max-w-lg h-auto object-contain"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
