import { useState } from "react";
import InputBox from "./components/InputBox.jsx";
import ResultBox from "./components/ResultBox.jsx";

function App() {
  const [text, setText] = useState("");
  const [seoResult, setSeoResult] = useState(null);

  return (
    <div className="container">
      <h1>SEO Analyzer</h1>

      
      <InputBox text={text} setText={setText} setSeoResult={setSeoResult} />
      {seoResult && <ResultBox seoResult={seoResult} setText={setText} />}
    </div>
  );
}

export default App;
