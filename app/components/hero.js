export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-amber-50 via-green-50 to-lime-100 text-gray-800 py-16 md:py-20 relative overflow-hidden">
      
      {/* Farm Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="farm" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M10 0 L0 10 L10 20 L20 10 Z" fill="#22c55e" />
            </pattern>
            <rect width="100" height="100" fill="url(#farm)" />
          </svg>
        </div>
      </div>

      {/* Sun & Soil Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-48 h-48 md:w-64 md:h-64 bg-yellow-300 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-600 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">

        {/* Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-3 rounded-full text-sm md:text-base font-bold shadow-lg">
            <span className="text-xl">Empowering 1000+ Farmer Groups (FPOs) Across India</span>
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Connecting Farmers to 
          <span className="text-green-700 block">Markets & Opportunities</span>
        </h1>

        <p className="text-lg md:text-xl mb-10 text-gray-700 max-w-3xl mx-auto leading-relaxed">
          For small farmers: 
          <span className="font-bold text-green-600">Digital Marketplace</span> and 
          <span className="font-bold text-amber-600">Better Prices</span> — 
          Direct to buyers, no middlemen!
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-amber-300 max-w-4xl mx-auto">
          
          <div className="text-left mb-5">
            <h3 className="text-2xl md:text-3xl font-bold text-amber-800 flex items-center gap-2">
              <span>Find Your Perfect Product</span>
            </h3>
            <p className="text-green-700 text-sm md:text-base mt-1">
              Rice, fruits, spices, dairy — everything in one click
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                <svg className="h-7 w-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Product, village, FPO or crop name..."
                className="w-full pl-14 pr-6 py-5 rounded-2xl text-lg border-2 border-amber-200 focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500 shadow-inner transition-all duration-300"
              />
            </div>

            <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl transform transition hover:scale-105 flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </button>
          </div>

          {/* WhatsApp Button - WORKING with 9897891511 */}
          <div className="mt-6 text-center">
            <a
              href="https://wa.me/919897891511?text=Hello!%20I%20need%20help%20selling%20my%20farm%20products"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transform transition hover:scale-105"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.263c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Get Help on WhatsApp
            </a>
          </div>

          {/* Popular Tags */}
          <div className="mt-8">
            <p className="text-sm md:text-base font-bold text-amber-700 mb-3">Popular Searches:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { name: "Organic Rice", color: "green" },
                { name: "Fresh Mangoes", color: "yellow" },
                { name: "Spices", color: "orange" },
                { name: "Dairy Products", color: "blue" },
                { name: "Herbs", color: "purple" }
              ].map((tag, i) => (
                <span
                  key={i}
                  className={`bg-gradient-to-r from-${tag.color}-100 to-${tag.color}-200 text-${tag.color}-800 px-5 py-3 rounded-full text-sm md:text-base font-bold border-2 border-${tag.color}-300 hover:from-${tag.color}-200 hover:to-${tag.color}-300 cursor-pointer transition-all shadow-md`}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}