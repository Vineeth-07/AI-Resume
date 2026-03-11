import { useState } from "react";
import UploadResume from "../components/UploadResume";
import Result from "../components/Result";

function Home() {

  const [analysis, setAnalysis] = useState(null);

  return (
    <div style={{ padding: "40px" }}>

      <h1>AI Resume Analyzer</h1>

      <UploadResume setAnalysis={setAnalysis} />

      {analysis && (
        <Result analysis={analysis} />
      )}

    </div>
  );
}

export default Home;