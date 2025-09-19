import React from "react";
import HardwareTable from "./HardwareTable";
import GlassTable from "./GlassTable";
import SectionTable from "./SectionTable";
import { unitTemplate } from "../unitTemplate";

function Output({ data }) {
  return (
    <div className="p-4">
      <SectionTable
        sections={data.sections_output}
        template={unitTemplate}
      ></SectionTable>
      <HardwareTable
        hardware={data.hardware_output}
        template={unitTemplate}
      ></HardwareTable>
      <GlassTable
        glass={data.glass_output}
        template={unitTemplate}
      ></GlassTable>
    </div>
  );
}

export default Output;
