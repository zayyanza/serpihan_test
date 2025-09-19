import React from 'react'

function GlassTable({ glass, template }) {
  return (
    <div className="mt-6">
      <h2 className="font-bold text-lg mb-2">Glass</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Glass</th>
            <th className="border px-4 py-2">Formula</th>
            <th className="border px-4 py-2">Per Unit</th>
            <th className="border px-4 py-2">Total (m²)</th>
          </tr>
        </thead>
        <tbody>
          {template.glass.map((item) => {
            const calc = glass[item.name];
            return (
              <tr key={item.name} className="odd:bg-white even:bg-gray-50">
                <td className="border px-4 py-2">{item.name}</td>
                <td className="border px-4 py-2">{item.formula}</td>
                <td className="border px-4 py-2">{calc.formula_output.toFixed(2)} m²</td>
                <td className="border px-4 py-2">{calc.total.toFixed(2)} m²</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default GlassTable