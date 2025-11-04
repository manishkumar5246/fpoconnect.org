export default function MeukartSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Dim Twilight Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-50"></div>
      
      {/* Soft Sunlight Glow (Dim) */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-radial from-amber-300 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-gradient-radial from-lime-300 to-transparent blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-radial from-yellow-200 to-transparent blur-3xl"></div>
      </div>

      {/* Subtle Farm Texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#d4a574_1px,_transparent_1px)] bg-[length:50px_50px]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-md">
            B2B Marketplace for FPOs
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-4">
            Meukart FPO-to-FPO Trade
          </h2>

          <p className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto leading-relaxed font-medium">
            Secure, membership-based B2B platform connecting Farmer Producer Organizations for bulk trading, wholesale pricing, and direct supply chain integration.
          </p>
        </div>

        {/* Feature Card – Glassmorphism */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-amber-100 p-8 md:p-10 max-w-2xl mx-auto">

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full mb-4 shadow-lg">
              <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-amber-900">Ready to Trade?</h3>
          </div>

          <p className="text-amber-800 mb-8 text-center leading-relaxed">
            Access verified FPOs, negotiate bulk deals, track orders, and manage payments — all in one secure platform.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
              <div className="text-2xl font-bold text-amber-800">Wholesale Rates</div>
              <p className="text-sm text-amber-700">Best market prices</p>
            </div>
            <div className="bg-gradient-to-br from-lime-50 to-emerald-50 rounded-lg p-4 border border-lime-200">
              <div className="text-2xl font-bold text-emerald-800">Bulk Orders</div>
              <p className="text-sm text-emerald-700">100kg to 100MT</p>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-4 border border-teal-200">
              <div className="text-2xl font-bold text-teal-800">Direct Deals</div>
              <p className="text-sm text-teal-700">No middlemen</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://meukart.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl transform transition hover:scale-105"
            >
              Login to Meukart
            </a>

            <a
              href="https://wa.me/919897891511?text=Need%20help%20with%20Meukart%20FPO%20login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-300 px-6 py-4 rounded-xl font-bold text-lg shadow-md transition"
            >
              Get Help on WhatsApp
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-amber-100 flex flex-wrap justify-center gap-3 text-xs md:text-sm text-amber-700">
            <span className="flex items-center gap-1 font-medium">
              Verified FPOs Only
            </span>
            <span className="flex items-center gap-1 font-medium">
              Secure Payments
            </span>
            <span className="flex items-center gap-1 font-medium">
              Real-time Tracking
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}