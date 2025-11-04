export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo2.png" alt="FPOConnect Logo" className="h-20 w-20 p-1" />
              <span className="text-xl font-bold">FPOConnectIndia</span>
            </div>
            <p className="text-gray-300 mb-4">
              Empowering small and marginal farmers through digital value chain enhancement.
            </p>
            <p className="text-sm text-gray-400">© 2025 FPOConnect India Private Limited. All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#fpos" className="hover:text-yellow-300 transition-colors">
                  FPOs Directory
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-yellow-300 transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#eco-tourism" className="hover:text-yellow-300 transition-colors">
                  Eco-Tourism
                </a>
              </li>
              <li>
                <a href="https://meukart.com" className="hover:text-yellow-300 transition-colors">
                  FPO2FPO Trade
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Commercials */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact & Partnerships</h3>
            <div className="text-gray-300 space-y-2">
              <p>For partnerships and advertising opportunities:</p>
              <p className="text-yellow-300">contact@fpoconnect.org</p>
              <p className="text-yellow-300">+91-9897891511</p>
              <p className="text-yellow-300">fpoconnectindia@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>Connecting farmers to markets, one click at a time.</p>
        </div>
      </div>
    </footer>
  )
}
