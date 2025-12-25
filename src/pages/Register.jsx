export default function Register() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-8">
      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side - Register Form */}
        <div className="max-w-md">
          <h1 className="font-eina-bold text-[42px] text-white mb-2">Create new account</h1>
          <p className="font-eina-regular text-[15px] text-white/60 mb-10">Start Trading Today !</p>

          <form className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="font-eina-regular text-[14px] text-white block mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full px-4 py-3.5 rounded-lg bg-[#2a2a2a] border border-white/10 text-white font-eina-regular text-[14px] placeholder:text-white/40 focus:outline-none focus:border-[#F2AD43]/50 transition-colors"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="font-eina-regular text-[14px] text-white block mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full px-4 py-3.5 rounded-lg bg-[#2a2a2a] border border-white/10 text-white font-eina-regular text-[14px] placeholder:text-white/40 focus:outline-none focus:border-[#F2AD43]/50 transition-colors"
              />
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="font-eina-regular text-[14px] text-white block mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full px-4 py-3.5 rounded-lg bg-[#2a2a2a] border border-white/10 text-white font-eina-regular text-[14px] placeholder:text-white/40 focus:outline-none focus:border-[#F2AD43]/50 transition-colors"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 w-4 h-4 rounded border border-white/20 bg-[#2a2a2a] appearance-none checked:bg-[#F2AD43] checked:border-[#F2AD43] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                style={{
                  backgroundImage: 'none'
                }}
                onInput={(e) => {
                  if (e.target.checked) {
                    e.target.style.backgroundImage = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23000000' stroke-width='3'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M5 13l4 4L19 7'/%3E%3C/svg%3E")`;
                  } else {
                    e.target.style.backgroundImage = 'none';
                  }
                }}
              />
              <label htmlFor="terms" className="font-eina-regular text-[13px] text-white/60 leading-relaxed cursor-pointer">
                I agree to the <span className="text-[#F2AD43]">Terms of service</span> and <span className="text-[#F2AD43]">Privacy Policy</span>, including <span className="text-white/80">Cookie Use</span>.
              </label>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#F2AD43] hover:bg-[#d89935] font-eina-regular text-[15px] text-black transition-colors"
            >
              Continue
            </button>

            {/* Sign In Link */}
            <p className="text-center font-eina-regular text-[14px] text-white/60">
              Already have an account? <a href="/login" className="text-[#F2AD43] hover:underline">Sign in</a>
            </p>
          </form>
        </div>

        {/* Right Side - Trading Visual */}
        <div className="flex items-center justify-center">
          <div 
            className="relative w-full max-w-md aspect-square rounded-3xl bg-[#2a2a2a] p-12 flex items-center justify-center"
            style={{
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Stock Tickers */}
            <div className="absolute top-8 right-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-white/60"></div>
              <span className="font-eina-bold text-[12px] text-white/80">NVDA</span>
            </div>

            <div className="absolute bottom-20 left-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-white/60"></div>
              <span className="font-eina-bold text-[12px] text-white/80">AAPL</span>
            </div>

            {/* Candlestick Chart */}
            <div className="relative flex items-end justify-center gap-8 h-64">
              {/* Candle 1 - Red/Bearish */}
              <div className="relative flex flex-col items-center justify-end h-full">
                <div className="w-1 h-24 bg-gradient-to-b from-[#ff6b6b]/60 to-[#ff6b6b]/40"></div>
                <div 
                  className="w-12 h-32 rounded-lg mt-1"
                  style={{
                    background: 'linear-gradient(135deg, #ff7b7b 0%, #ff5555 50%, #ff3333 100%)',
                    boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)'
                  }}
                ></div>
                <div className="w-1 h-20 bg-gradient-to-b from-[#ff6b6b]/40 to-[#ff6b6b]/20 mt-1"></div>
              </div>

              {/* Candle 2 - Green/Bullish (shorter) */}
              <div className="relative flex flex-col items-center justify-end h-full">
                <div className="w-1 h-32 bg-gradient-to-b from-[#6bff6b]/60 to-[#6bff6b]/40"></div>
                <div 
                  className="w-12 h-24 rounded-lg mt-1"
                  style={{
                    background: 'linear-gradient(135deg, #7bff7b 0%, #55ff55 50%, #33ff33 100%)',
                    boxShadow: '0 10px 30px rgba(107, 255, 107, 0.4)'
                  }}
                ></div>
                <div className="w-1 h-16 bg-gradient-to-b from-[#6bff6b]/40 to-[#6bff6b]/20 mt-1"></div>
              </div>

              {/* Candle 3 - Red/Bearish (tall) */}
              <div className="relative flex flex-col items-center justify-end h-full">
                <div className="w-1 h-20 bg-gradient-to-b from-[#ff6b6b]/60 to-[#ff6b6b]/40"></div>
                <div 
                  className="w-12 h-40 rounded-lg mt-1"
                  style={{
                    background: 'linear-gradient(135deg, #ff7b7b 0%, #ff5555 50%, #ff3333 100%)',
                    boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)'
                  }}
                ></div>
                <div className="w-1 h-16 bg-gradient-to-b from-[#ff6b6b]/40 to-[#ff6b6b]/20 mt-1"></div>
              </div>

              {/* Candle 4 - Green/Bullish (tallest) */}
              <div className="relative flex flex-col items-center justify-end h-full">
                <div className="w-1 h-16 bg-gradient-to-b from-[#6bff6b]/60 to-[#6bff6b]/40"></div>
                <div 
                  className="w-12 h-48 rounded-lg mt-1"
                  style={{
                    background: 'linear-gradient(135deg, #7bff7b 0%, #55ff55 50%, #33ff33 100%)',
                    boxShadow: '0 10px 30px rgba(107, 255, 107, 0.4)'
                  }}
                ></div>
                <div className="w-1 h-12 bg-gradient-to-b from-[#6bff6b]/40 to-[#6bff6b]/20 mt-1"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
