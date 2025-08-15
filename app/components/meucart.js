export default function MeukartSection() {
  return (
    <section className="py-16 bg-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Meukart FPO-to-FPO Trade</h2>
        <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
          Exclusive B2B marketplace for secure, membership-based trading between Farmer Producer Organizations
        </p>
        <div className="bg-green-700 rounded-lg p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">Ready to Trade?</h3>
          <p className="text-green-100 mb-6">
            Access wholesale pricing, bulk orders, and direct FPO-to-FPO transactions
          </p>
          <a
            href="https://meukart.com"
            className="inline-block bg-yellow-500 text-green-800 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors"
          >
            Login to Meukart
          </a>
        </div>
      </div>
    </section>
  )
}
