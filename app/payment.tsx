export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#f4f7fa] pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-[#2c3e50]">Your cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* SISI KIRI: Detail Produk */}
          <div className="flex-1 space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold">Business plan</h2>
                  <p className="text-gray-500 text-sm">Period: 48 months</p>
                </div>
                <div className="text-right">
                  <span className="bg-yellow-300 text-xs font-bold px-2 py-1 rounded mr-2">SAVE $768.00</span>
                  <span className="text-xl font-bold">$2.99/mo</span>
                </div>
              </div>
              
              {/* Promo Banner Style */}
              <div className="bg-[#1d1d42] text-white p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-yellow-400">%</span>
                  <p className="text-sm">Biggest savings on 48-month plans + 3 mo. free</p>
                </div>
                <div className="flex gap-2 font-mono">
                  <div className="bg-white/10 p-1 rounded">03d</div> :
                  <div className="bg-white/10 p-1 rounded">16h</div>
                </div>
              </div>
            </div>

            {/* Bagian Secure Domain */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold flex items-center gap-2">
                <span className="text-purple-600">🌐</span> Secure your domain
              </h3>
              <div className="mt-4 flex gap-2">
                <input type="text" placeholder="Search domain name" className="flex-1 border p-2 rounded-lg outline-none focus:border-blue-400" />
                <button className="bg-gray-100 px-4 py-2 rounded-lg font-bold">Search</button>
              </div>
            </div>
          </div>

          {/* SISI KANAN: Order Summary (Sticky) */}
          <div className="w-full lg:w-[350px]">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-28">
              <h2 className="font-bold text-lg mb-4">Order summary</h2>
              <div className="space-y-3 text-sm text-gray-600 border-b pb-4">
                <div className="flex justify-between"><span>Business plan</span> <span>$143.52</span></div>
                <div className="flex justify-between"><span>Daily backup</span> <span className="text-green-600">FREE</span></div>
                <div className="flex justify-between text-black font-bold mt-4">
                  <span>Total</span> <span>$159.31</span>
                </div>
              </div>
              
              <button className="w-full bg-[#673de6] hover:bg-[#5329cc] text-white font-bold py-3 rounded-lg mt-6 transition-colors">
                Continue
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
