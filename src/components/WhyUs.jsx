export default function WhyUs() {
  const cards = [
    {
      icon: "/svg/build.svg",
      title: "Institutional Power, Individual Access",
      description: "Built On Industry-Leading API Architecture, We Provide You With The Same High-Performance Execution Used By The Pros."
    },
    {
      icon: "/svg/light.svg",
      title: "Lightning-Fast Execution",
      description: "Seconds Matter. Experience Near-Instant Order Execution With Our Low-Latency Infrastructure, Ensuring You Never Miss A Market Move."
    },
    {
      icon: "/svg/dollar.svg",
      title: "True Commission-Free Trading",
      description: "Keep 100% Of Your Gains. With Zero-Commission Trades And No Hidden Fees, We Make Sure Your Capital Works Exclusively For You."
    }
  ];

  return (
    <section className="py-20 relative z-10">
      {/* Background Flare Effect */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(242, 173, 67, 0.15) 0%, rgba(242, 173, 67, 0.08) 15%, rgba(242, 173, 67, 0.03) 35%, transparent 70%)',
          filter: 'blur(100px)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Why Us Tag */}
          <div 
            className="px-6 py-2 rounded-full border border-[#F2AD43]/30 bg-[##24211B] mb-8"
            style={{
              boxShadow: 'inset 0 0 15px 3px rgba(242, 173, 67, 0.2)'
            }}
          >
            <span className="font-eina-regular text-[13px] text-white tracking-wider">
              WHY US ?
            </span>
          </div>

          {/* Section Title */}
          <h2 className="font-eina-bold text-[50px] text-white leading-tight mb-16">
            Why Choose YAC Trade Platform ?
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl mt-8">
            {cards.map((card, index) => (
              <div
                key={index}
                className="relative group"
              >
                {/* Card Background Flare */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(242, 173, 67, 0.2) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    transform: 'scale(1.2)'
                  }}
                ></div>

                {/* Glassmorphism Card */}
                <div
                  className="relative p-8 rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-[#F2AD43]/30"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                  }}
                >
                  {/* Icon Circle - Top Left Corner */}
                  <div className="absolute top-6 left-6 w-14 h-14">
                    <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0">
                      <defs>
                        <radialGradient id={`strokeGradient-${index}`}>
                          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
                          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
                        </radialGradient>
                      </defs>
                      {/* Circle background */}
                      <circle 
                        cx="28" 
                        cy="28" 
                        r="27.5" 
                        fill="rgba(113, 84, 39, 0.1)"
                      />
                      {/* Circle stroke with gradient */}
                      <circle 
                        cx="28" 
                        cy="28" 
                        r="27.5" 
                        fill="none"
                        stroke={`url(#strokeGradient-${index})`}
                        strokeWidth="1"
                      />
                    </svg>
                    {/* SVG Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img 
                        src={card.icon} 
                        alt={card.title}
                        className="w-6 h-6"
                        style={{ filter: 'brightness(0) saturate(100%) invert(60%) sepia(47%) saturate(676%) hue-rotate(359deg) brightness(91%) contrast(88%)' }}
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-eina-semibold text-[17px] text-white mb-4 text-left mt-16">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="font-eina-regular text-[14px] text-white/70 text-left leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
