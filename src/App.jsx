import React from "react";
import InputForm from "./components/InputForm";
import Output from "./components/Output";
import { useState } from "react";

export default function App() {
  const [output, setOutput] = useState(null);

  return (
    <>
      <InputForm onCalculate={setOutput}></InputForm>
      {output && <Output data={output} />}
    </>
  );
}
