export default function EcoTourismSection() {
  const packages = [
    {
      name: "Orchard Adventure",
      description: "2-day farm stay with mango picking and traditional cooking",
      fpo: "GreenFields",
      duration: "2 Days",
      price: "₹2,500/person",
      image: "/mango-orchard-farm-stay.png",
      highlights: ["Mango Picking", "Traditional Cooking", "Farm Tour"],
      rating: 4.8,
    },
    {
      name: "Spice Trail Tour",
      description: "3-day journey through spice plantations and processing units",
      fpo: "SpiceTraders",
      duration: "3 Days",
      price: "₹4,200/person",
      image: "/spice-plantation-tour.png",
      highlights: ["Spice Gardens", "Processing Units", "Local Cuisine"],
      rating: 4.9,
    },
    {
      name: "Dairy Farm Experience",
      description: "1-day hands-on experience with cattle care and milk processing",
      fpo: "DairyCoop",
      duration: "1 Day",
      price: "₹1,800/person",
      image: "/dairy-farm-experience.png",
      highlights: ["Cattle Care", "Milk Processing", "Fresh Products"],
      rating: 4.7,
    },
    {
      name: "Organic Living Retreat",
      description: "4-day wellness retreat with organic farming and yoga",
      fpo: "OrganicHarvest",
      duration: "4 Days",
      price: "₹6,500/person",
      image: "/organic-farm-retreat.png",
      highlights: ["Yoga Sessions", "Organic Farming", "Wellness Activities"],
      rating: 4.9,
    },
  ]

  return (
    <section id="eco-tourism" className="py-20 bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">🌿 Eco/Farm Tourism</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sustainable farm experiences and authentic rural living adventures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100"
            >
              <div className="relative">
                <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-48 object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm font-semibold text-gray-800">{pkg.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {pkg.duration}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{pkg.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{pkg.description}</p>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {pkg.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <p className="flex items-center gap-2">
                    <span className="text-green-600">🏢</span>
                    <span className="font-medium text-gray-700">Partner FPO:</span>
                    <span className="text-gray-600">{pkg.fpo}</span>
                  </p>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                </div>

                <button className="w-full bg-gradient-to-r cursor-pointer from-yellow-400 via-yellow-500 to-orange-400 text-white py-3 rounded-xl font-bold hover:from-yellow-300 hover:via-yellow-400 hover:to-orange-300 transition-all duration-300 shadow-lg transform hover:scale-105">
                  🎯 Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to list your farm tourism package?</p>
          <button className="bg-gradient-to-r cursor-pointer from-green-600 to-green-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-500 hover:to-green-600 transition-all duration-300">
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  )
}
