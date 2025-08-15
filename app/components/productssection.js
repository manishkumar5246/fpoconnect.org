export default function ProductsSection() {
  const products = [
    // Agriculture Section
    {
      name: "Premium Wheat Flour",
      type: "Agriculture",
      category: "Cereal",
      status: "Processed",
      fpo: "WheatFarmers United",
      region: "Punjab",
      price: "₹65/kg",
      image: "/wheat (2)-min.jpg",
    },
    {
      name: "Organic Cotton",
      type: "Agriculture",
      category: "Fiber",
      status: "Raw",
      fpo: "CottonGrowers Collective",
      region: "Gujarat",
      price: "₹145/kg",
      image: "/cotton-min.jpg",
    },
    // Horticulture Section
    {
      name: "Fresh Pomegranates",
      type: "Horticulture",
      category: "Fruit",
      status: "Raw",
      fpo: "PomeFresh Growers",
      region: "Maharashtra",
      price: "₹180/kg",
      image: "/pomo.jpg",
    },
    {
      name: "Rose Petals (Dried)",
      type: "Horticulture",
      category: "Flower",
      status: "Processed",
      fpo: "FloralHarvest Co-op",
      region: "Rajasthan",
      price: "₹850/kg",
      image: "/turmeric-powder.png",
    },
    // Existing products
    {
      name: "Organic Mangoes",
      type: "Horticulture",
      category: "Fruit",
      status: "Raw",
      fpo: "GreenFields",
      region: "Maharashtra",
      price: "₹120/kg",
      image: "/mango.jpg",
    },
    {
      name: "Turmeric Powder",
      type: "Agriculture",
      category: "Spice",
      status: "Processed",
      fpo: "SpiceTraders",
      region: "Karnataka",
      price: "₹180/kg",
      image: "/turmeric-powder.png",
    },
    {
      name: "Fresh Milk",
      type: "Agriculture",
      category: "Dairy",
      status: "Raw",
      fpo: "DairyCoop",
      region: "Punjab",
      price: "₹45/liter",
      image: "/milk.png",
    },
    {
      name: "Basmati Rice",
      type: "Agriculture",
      category: "Cereal",
      status: "Processed",
      fpo: "GrainMasters",
      region: "Uttar Pradesh",
      price: "₹85/kg",
      image: "/basmati-rice-grains.png",
    },
    {
      name: "Organic Honey",
      type: "Agriculture",
      category: "Natural",
      status: "Raw",
      fpo: "OrganicHarvest",
      region: "Kerala",
      price: "₹320/kg",
      image: "/organic-honey-jar.png",
    },
    {
      name: "Apple Juice",
      type: "Horticulture",
      category: "Beverage",
      status: "Processed",
      fpo: "FreshFruit",
      region: "Himachal Pradesh",
      price: "₹95/bottle",
      image: "/apple juice-min.jpg",
    },
  ]

  const agricultureProducts = products.filter((p) => p.type === "Agriculture")
  const horticultureProducts = products.filter((p) => p.type === "Horticulture")

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              product.type === "Agriculture" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
            }`}
          >
            {product.type}
          </span>
        </div>
        <div className="space-y-1 mb-4 text-sm text-gray-600">
          <p>
            <span className="font-medium">Category:</span> {product.category}
          </p>
          <p>
            <span className="font-medium">Status:</span> {product.status}
          </p>
          <p>
            <span className="font-medium">FPO:</span> {product.fpo}
          </p>
          <p>
            <span className="font-medium">Region:</span> {product.region}
          </p>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-green-600">{product.price}</span>
          <span className="text-sm text-blue-600 underline cursor-pointer hover:text-blue-800">View Traceability</span>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 cursor-pointer bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-800 py-2 px-4 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300">
            View
          </button>
          <button className="flex-1 cursor-pointer bg-gradient-to-r from-green-600 to-green-700 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-500 hover:to-green-600 transition-all duration-300">
            FPO
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-stone-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">FPO-to-Customer Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Traceable agricultural and horticultural products directly from farmers
          </p>
        </div>

        {/* Agriculture Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-green-700 mb-8 text-center">🌾 Agriculture Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agricultureProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </div>

        {/* Horticulture Section */}
        <div>
          <h3 className="text-3xl font-bold text-orange-700 mb-8 text-center">🍎 Horticulture Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {horticultureProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
