import React from 'react'

function HardwareTable({hardware, template}) {
  return (
    <div className="mt-6">
      <h2 className="font-bold text-lg mb-2">Hardware</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Hardware</th>
            <th className="border px-4 py-2">Qty/Unit</th>
            <th className="border px-4 py-2">Total Qty</th>
          </tr>
        </thead>
        <tbody>
          {template.hardware.map((item) => (
            <tr key={item.name} className="odd:bg-white even:bg-gray-50">
              <td className="border px-4 py-2">{item.name}</td>
              <td className="border px-4 py-2">{item.qty_per_unit}</td>
              <td className="border px-4 py-2">{hardware[item.name]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default HardwareTable