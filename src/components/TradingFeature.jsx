export default function TradingFeature() {
  return (
    <section className="py-20 relative z-10">
      {/* Background Flare Effect */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[700px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(242, 173, 67, 0.12) 0%, rgba(242, 173, 67, 0.06) 20%, transparent 60%)',
          filter: 'blur(90px)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          {/* Left Side - Visual */}
          <div className="relative flex items-center justify-center min-h-[400px]">
            {/* Glowing Background Effect */}
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(242, 173, 67, 0.15) 0%, rgba(242, 173, 67, 0.05) 40%, transparent 70%)',
                filter: 'blur(40px)'
              }}
            ></div>

            {/* Connection Lines */}
            <svg className="absolute w-full h-full" viewBox="0 0 400 400" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#F2AD43', stopOpacity: 0.4}} />
                  <stop offset="100%" style={{stopColor: '#F2AD43', stopOpacity: 0.1}} />
                </linearGradient>
              </defs>
              {/* Top Left to Center */}
              <line x1="100" y1="100" x2="200" y2="200" stroke="url(#lineGradient)" strokeWidth="1.5" />
              {/* Top Right to Center */}
              <line x1="300" y1="100" x2="200" y2="200" stroke="url(#lineGradient)" strokeWidth="1.5" />
              {/* Bottom Left to Center */}
              <line x1="100" y1="300" x2="200" y2="200" stroke="url(#lineGradient)" strokeWidth="1.5" />
              {/* Bottom Right to Center */}
              <line x1="300" y1="300" x2="200" y2="200" stroke="url(#lineGradient)" strokeWidth="1.5" />
            </svg>

            {/* Center Circle - Alpaca Logo */}
            <div className="relative z-10">
              <div 
                className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F2AD43] to-[#d89935] flex items-center justify-center shadow-lg"
                style={{
                  boxShadow: '0 0 40px rgba(242, 173, 67, 0.4)'
                }}
              >
                <span className="font-eina-bold text-[20px] text-black">A</span>
              </div>

              {/* Orbiting Tech Logos - Only 4 Diagonal */}
              
              {/* Top Right - Plaid */}
              <div 
                className="absolute -top-16 -right-20 w-14 h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:scale-110 transition-transform z-20 p-2"
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}
              >
                <img src="/comps/plaid.webp" alt="Plaid" className="w-full h-full object-contain" />
              </div>

              {/* Bottom Right - AWS */}
              <div 
                className="absolute -bottom-16 -right-20 w-14 h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:scale-110 transition-transform z-20 p-2"
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}
              >
                <img src="/comps/aws.webp" alt="AWS" className="w-full h-full object-contain" />
              </div>

              {/* Bottom Left - Stripe */}
              <div 
                className="absolute -bottom-16 -left-20 w-14 h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:scale-110 transition-transform z-20 p-2"
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}
              >
                <img src="/comps/stripe.webp" alt="Stripe" className="w-full h-full object-contain" />
              </div>

              {/* Top Left - TradingView */}
              <div 
                className="absolute -top-16 -left-20 w-14 h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:scale-110 transition-transform z-20 p-2"
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}
              >
                <img src="/comps/tv.webp" alt="TradingView" className="w-full h-full object-contain rounded-[20px]" />
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="flex flex-col">
            {/* Tag */}
            <div 
              className="px-6 py-2 rounded-full border border-[#F2AD43]/30 bg-[##24211B] mb-6 w-fit"
              style={{
                boxShadow: 'inset 0 0 15px 3px rgba(242, 173, 67, 0.2)'
              }}
            >
              <span className="font-eina-regular text-[13px] text-white tracking-wider">
                POWERED BY ALPACA
              </span>
            </div>

            {/* Title */}
            <h2 className="font-eina-bold text-[45px] text-white leading-tight mb-6">
              What is Our Trading Infrastructure?
            </h2>

            {/* Description */}
            <p className="font-eina-regular text-[15px] text-white/70 leading-relaxed mb-8">
              Our platform is built on Alpaca's institutional-grade brokerage infrastructure, designed to deliver lightning-fast execution with zero latency. As a trader, you'll get access to real-time market data, instant order execution, and commission-free trading—all while we handle the complexity behind the scenes.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
