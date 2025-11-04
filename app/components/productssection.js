export default function ProductsSection() {
  const products = [
    // Agriculture
    { name: "Premium Wheat Flour", type: "Agriculture", category: "Cereal", status: "Processed", fpo: "WheatFarmers United", region: "Punjab", price: "₹65/kg", image: "/wheat (2)-min.jpg" },
    { name: "Organic Cotton", type: "Agriculture", category: "Fiber", status: "Raw", fpo: "CottonGrowers Collective", region: "Gujarat", price: "₹145/kg", image: "/cotton-min.jpg" },
    { name: "Turmeric Powder", type: "Agriculture", category: "Spice", status: "Processed", fpo: "SpiceTraders", region: "Karnataka", price: "₹180/kg", image: "/turmeric-powder.png" },
    { name: "Basmati Rice", type: "Agriculture", category: "Cereal", status: "Processed", fpo: "GrainMasters", region: "Uttar Pradesh", price: "₹85/kg", image: "/basmati-rice-grains.png" },
    { name: "Fresh Milk", type: "Agriculture", category: "Dairy", status: "Raw", fpo: "DairyCoop", region: "Punjab", price: "₹45/liter", image: "/milk.png" },
    { name: "Organic Honey", type: "Agriculture", category: "Natural", status: "Raw", fpo: "OrganicHarvest", region: "Kerala", price: "₹320/kg", image: "/organic-honey-jar.png" },
    // Horticulture
    { name: "Fresh Pomegranates", type: "Horticulture", category: "Fruit", status: "Raw", fpo: "PomeFresh Growers", region: "Maharashtra", price: "₹180/kg", image: "/pomo.jpg" },
    { name: "Organic Mangoes", type: "Horticulture", category: "Fruit", status: "Raw", fpo: "GreenFields", region: "Maharashtra", price: "₹120/kg", image: "/mango.jpg" },
    { name: "Apple Juice", type: "Horticulture", category: "Beverage", status: "Processed", fpo: "FreshFruit", region: "Himachal Pradesh", price: "₹95/bottle", image: "/apple juice-min.jpg" },
    { name: "Rose Petals (Dried)", type: "Horticulture", category: "Flower", status: "Processed", fpo: "FloralHarvest Co-op", region: "Rajasthan", price: "₹850/kg", image: "/turmeric-powder.png" },
  ];

  const agricultureProducts = products.filter(p => p.type === "Agriculture");
  const horticultureProducts = products.filter(p => p.type === "Horticulture");

  const ProductCard = ({ product }) => (
    <div className="group bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-400 overflow-hidden border border-amber-100">
      {/* Image */}
      <div className="relative overflow-hidden h-56 bg-gradient-to-t from-amber-50 to-transparent">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
            product.type === "Agriculture"
              ? "bg-emerald-600 text-white"
              : "bg-amber-600 text-white"
          }`}>
            {product.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3 bg-gradient-to-b from-white to-amber-50/30">
        <h3 className="text-lg font-bold text-amber-900 line-clamp-1">{product.name}</h3>
        
        <div className="space-y-1 text-sm text-amber-700">
          <p><span className="font-semibold">Cat:</span> {product.category}</p>
          <p><span className="font-semibold">FPO:</span> {product.fpo}</p>
          <p><span className="font-semibold">From:</span> {product.region}</p>
        </div>

        {/* Price & Traceability */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-amber-800">{product.price}</span>
          <a href="#" className="text-amber-700 text-sm font-medium hover:underline flex items-center gap-1">
            Trace
          </a>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-3">
          <button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white py-2.5 px-4 rounded-lg font-bold text-sm transition-all duration-300 shadow-md">
            View Product
          </button>
          <button className="flex-1 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white py-2.5 px-4 rounded-lg font-bold text-sm transition-all duration-300 shadow-md">
            Contact FPO
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="products" className="py-20 md:py-28 relative overflow-hidden">
      
      {/* Golden Hour Dim Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-yellow-50 to-emerald-50"></div>
      
      {/* Soft Sunlight Glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-radial from-yellow-300 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-radial from-amber-200 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-radial from-lime-200 to-transparent blur-3xl"></div>
      </div>

      {/* Subtle Farm Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#d4a574_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-md">
            Premium Farm-Fresh
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-4">
            FPO-to-Customer Products
          </h2>
          <p className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto font-medium">
            Harvested with care, delivered with trust — directly from India's finest FPOs
          </p>
        </div>

        {/* Agriculture Section */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold text-emerald-800 flex items-center justify-center gap-3">
              Agriculture Products
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {agricultureProducts.map((product, i) => (
              <ProductCard key={i} product={product} />
            ))}
          </div>
        </div>

        {/* Horticulture Section */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-bold text-emerald-800 flex items-center justify-center gap-3">
              Horticulture Products
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {horticultureProducts.map((product, i) => (
              <ProductCard key={i} product={product} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}