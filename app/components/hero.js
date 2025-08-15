export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 text-white py-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-green-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-yellow-300 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <span className="inline-block bg-yellow-400 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🌱 Empowering 1000+ FPOs Across India
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Connecting Farmers to
          <span className="text-yellow-300 block">Markets & Opportunities</span>
        </h1>

        <p className="text-xl md:text-2xl mb-12 text-green-100 max-w-4xl mx-auto leading-relaxed">
          Enhancing agricultural value chains for small and marginal farmers across India through
          <span className="text-yellow-200 font-semibold"> digital innovation</span> and
          <span className="text-yellow-200 font-semibold"> sustainable practices</span>
        </p>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-2xl p-8 shadow-2xl border-4 border-yellow-400/30">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-green-800 mb-2">Find Your Perfect Product</h3>
              <p className="text-green-600">Search from thousands of authentic farm products</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search products by type, name, region, or FPO..."
                  className="w-full pl-12 pr-6 py-5 rounded-xl text-gray-800 text-lg border-2 border-green-200 focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:border-yellow-400 shadow-lg transition-all duration-300"
                />
              </div>
              <button className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-400 text-green-800 px-12 py-5 rounded-xl font-bold text-lg hover:from-yellow-300 hover:via-yellow-400 hover:to-orange-300 transition-all duration-300 shadow-xl transform hover:scale-105 hover:shadow-2xl border-2 border-yellow-300">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                  Search Now
                </span>
              </button>
            </div>

            <div className="mt-6">
              <p className="text-sm text-green-600 mb-3 font-medium">Popular Searches:</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <span className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 px-4 py-2 rounded-full text-sm font-semibold hover:from-green-200 hover:to-green-300 cursor-pointer transition-all duration-200 border border-green-300">
                  🌾 Organic Rice
                </span>
                <span className="bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold hover:from-yellow-200 hover:to-yellow-300 cursor-pointer transition-all duration-200 border border-yellow-300">
                  🥭 Fresh Mangoes
                </span>
                <span className="bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold hover:from-orange-200 hover:to-orange-300 cursor-pointer transition-all duration-200 border border-orange-300">
                  🌶️ Spices
                </span>
                <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold hover:from-blue-200 hover:to-blue-300 cursor-pointer transition-all duration-200 border border-blue-300">
                  🥛 Dairy Products
                </span>
                <span className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold hover:from-purple-200 hover:to-purple-300 cursor-pointer transition-all duration-200 border border-purple-300">
                  🌿 Herbs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
