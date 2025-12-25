import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white mt-auto relative overflow-hidden">
      {/* Large Background Text */}
      <div 
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none opacity-5 flex justify-center"
        style={{
          fontSize: '210px',
          lineHeight: '1',
          fontWeight: '700',
          whiteSpace: 'nowrap',
          transform: 'translateY(40%)',
          marginTop: '60px'
        }}
      >
        <span className="font-eina-bold">YAC TRADING</span>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo/logo.png" alt="YAC Trading" className="h-8" />
              <span className="font-eina-bold text-[20px]">YAC Trading</span>
            </div>
            <p className="font-eina-regular text-[14px] text-white/60 leading-relaxed">
              YAC empowers traders to execute with precision and confidence — making institutional-grade tools accessible to everyone.
            </p>
          </div>
          
          {/* Platform Column */}
          <div>
            <h4 className="font-eina-bold text-[15px] mb-4">Platform</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/trading" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Trading
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Resources Column */}
          <div>
            <h4 className="font-eina-bold text-[15px] mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/faq" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Legal Column */}
          <div>
            <h4 className="font-eina-bold text-[15px] mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/terms-of-service" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cookie-use" className="font-eina-regular text-[14px] text-white/60 hover:text-white transition-colors">
                  Cookies Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mb-24 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-eina-regular text-[13px] text-white/60">
            © {new Date().getFullYear()} YAC Trading. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <Link to="/privacy" className="font-eina-regular text-[13px] text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="font-eina-regular text-[13px] text-white/60 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookie-use" className="font-eina-regular text-[13px] text-white/60 hover:text-white transition-colors">
              Cookies Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
