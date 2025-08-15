export default function FPODirectory() {
  const fpos = [
    {
      name: "GreenFields FPO",
      region: "Maharashtra",
      type: "Horticulture",
      website: "greenfields.fpcl.in",
    },
    {
      name: "DairyCoop Society",
      region: "Punjab",
      type: "Dairy",
      website: "dairycoop.cooperativesociety.ltd",
    },
    {
      name: "OrganicHarvest FPO",
      region: "Kerala",
      type: "Organic",
      website: "organicharvest.fpcl.in",
    },
    {
      name: "SpiceTraders FPO",
      region: "Karnataka",
      type: "Spices",
      website: "spicetraders.fpcl.in",
    },
    {
      name: "GrainMasters FPO",
      region: "Uttar Pradesh",
      type: "Cereals",
      website: "grainmasters.fpcl.in",
    },
    {
      name: "FreshFruit FPO",
      region: "Himachal Pradesh",
      type: "Horticulture",
      website: "freshfruit.fpcl.in",
    },
  ]

  return (
    <section id="fpos" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">FPOs Directory</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover over 1,000 Farmer Producer Organizations across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fpos.map((fpo, index) => (
            <div
              key={index}
              className="bg-stone-50 rounded-lg p-6 border border-green-100 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{fpo.name}</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-600">
                  <span className="font-medium">Region:</span> {fpo.region}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Type:</span> {fpo.type}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Website:</span>
                  <a href={`https://${fpo.website}`} className="text-green-600 hover:text-green-800 ml-1">
                    {fpo.website}
                  </a>
                </p>
              </div>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
