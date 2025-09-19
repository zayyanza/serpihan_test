export const unitTemplate = {
  unit: {
    name: "Fixed Window",
    code: "FW-1200x1400",
  },
  sections: [
    {
      name: "Frame Vertical (Jamb)",
      formula: "H - 20",
      qty_per_unit: 2,
    },
    {
      name: "Frame Horizontal (Transom)",
      formula: "W - 20",
      qty_per_unit: 2,
    },
  ],
  hardware: [
    { name: "Bracket", qty_per_unit: 4 },
    { name: "Screw", qty_per_unit: 8 },
  ],
  glass: [
    {
      name: "Clear Glass 6mm",
      formula: "(W * H) / 1000000",
      qty_per_unit: 1,
    },
  ],
};
