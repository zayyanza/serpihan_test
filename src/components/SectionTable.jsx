import React from 'react'

function SectionTable({sections, template}) {
  return (
    <div className="mt-6">
      <h2 className="font-bold text-lg mb-2">Sections</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Section</th>
            <th className="border px-4 py-2">Formula</th>
            <th className="border px-4 py-2">Result (mm)</th>
            <th className="border px-4 py-2">Qty/Unit</th>
            <th className="border px-4 py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {template.sections.map((section) => {
            const calc = sections[section.name];
            return (
              <tr key={section.name} className="odd:bg-white even:bg-gray-50">
                <td className="border px-4 py-2">{section.name}</td>

                <td className="border px-4 py-2">
                  {section.formula} = {calc.formula_output}
                </td>

                <td className="border px-4 py-2">{calc.formula_output} mm</td>

                <td className="border px-4 py-2">{section.qty_per_unit}</td>

                <td className="border px-4 py-2">
                  {section.qty_per_unit} × {calc.qty} ={" "}
                  {calc.total_qty} pcs @
                  {calc.formula_output} mm
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )
}

export default SectionTable