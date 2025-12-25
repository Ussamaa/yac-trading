import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import TradingFeature from '../components/TradingFeature'
import WhyUs from '../components/WhyUs'
import CallToAction from '../components/CallToAction'

export default function Home() {
  return (
    <div className="flex flex-col relative overflow-hidden bg-[#121212]">
      {/* Background Flare Effect */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(242, 173, 67, 0.25) 0%, rgba(242, 173, 67, 0.12) 5%, rgba(242, 173, 67, 0.05) 20%, transparent 70%)',
          filter: 'blur(80px)'
        }}
      ></div>

      <Header />
      <Hero />
      <TradingFeature />
      <WhyUs />
      <CallToAction />
      <Footer />
    </div>
  );
}
