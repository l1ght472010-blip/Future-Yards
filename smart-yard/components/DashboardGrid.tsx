import React from 'react'
import InteractiveMap from './InteractiveMap'

export default function DashboardGrid() {
  const handleSelect = (obj: any) => {
    // open detail - placeholder
    alert(`${obj.type} — ${Math.round(obj.fillLevel)}%`)
  }

  return (
    <div className="min-h-screen p-6 bg-[#fffaf0]">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
        <aside className="col-span-3 border-2 border-black p-4 shadow-lg">
          <h3 className="text-2xl font-bold mb-4">Controls</h3>
          <div className="space-y-3">
            <button className="w-full border-2 border-black bg-[#fff7b0] py-2 font-semibold">Add object</button>
            <button className="w-full border-2 border-black bg-[#bfffe0] py-2 font-semibold">Maintenance</button>
          </div>
        </aside>

        <main className="col-span-6">
          <div className="p-2">
            <InteractiveMap onSelect={handleSelect} />
          </div>
        </main>

        <aside className="col-span-3 border-2 border-black p-4 shadow-lg">
          <h3 className="text-2xl font-bold mb-4">Stats</h3>
          <div className="space-y-2">
            <div className="p-3 border-2 border-black bg-white">Top recyclers</div>
            <div className="p-3 border-2 border-black bg-white">Recent activity</div>
          </div>
        </aside>
      </div>
    </div>
  )
}
