import React, { useState } from "react";
import { unitTemplate } from "../unitTemplate";

function InputForm({onCalculate}) {
  const [formData, setFormData] = useState({
    width: 0,
    height: 0,
    qty: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const output = calculateOutput(unitTemplate);
    onCalculate(output);
  };

  const calculateOutput = (unit) => {
    let sections_output = {}
    let hardware_output = {};
    let glass_output = {};

    unit.sections.forEach((section) => {
        const calculateFormula = Function("W", "H", `return ${section.formula};`);
        sections_output = {
            ...sections_output,
            [section.name]: {
                formula_output: calculateFormula(
                    formData.width,
                    formData.height
                ),
                qty: formData.qty,
                total_qty: section.qty_per_unit * formData.qty
            },
        };
    });

    unit.hardware.forEach((hardware) => {
        hardware_output = {
            ...hardware_output,
            [hardware.name] : hardware.qty_per_unit * formData.qty
        }
    })

    unit.glass.forEach((glass) => {
        const calculateFormula = Function('W', 'H', `return ${glass.formula};`)
        glass_output = {
            ...glass_output,
            [glass.name] : {
                formula_output : calculateFormula(formData.width, formData.height),
                total: calculateFormula(formData.width, formData.height) * formData.qty
            }
        }
    })

    const output = {
        sections_output,
        hardware_output,
        glass_output

    }
    
    return output;
    
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col p-4 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Width</label>
          <input
            className="p-1 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            type="number"
            name="width"
            value={formData.width}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Height</label>
          <input
            className="p-1 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="width">Quantity</label>
          <input
           className="p-1 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            type="number"
            name="qty"
            value={formData.qty}
            onChange={handleChange}
            required
          />
        </div>

        <button className="w-24 py-2 px-3 border rounded-md" type="submit">Submit</button>
      </form>
    </div>
  );
}

export default InputForm;
