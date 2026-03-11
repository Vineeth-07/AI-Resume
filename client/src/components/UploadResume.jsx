import axios from "axios";
import { useState } from "react";

function UploadResume({ setAnalysis }) {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {

    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/resume/analyze",
        formData
      );

      setAnalysis(res.data.analysis);

    } catch (error) {
      console.error(error);
      alert("Error analyzing resume");
    }

    setLoading(false);
  };

  return (
    <div style={{ marginTop: "20px" }}>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadResume} style={{ marginLeft: "10px" }}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

    </div>
  );
}

export default UploadResume;