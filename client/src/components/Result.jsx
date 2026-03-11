function Result({ analysis }) {

  return (

    <div style={{ marginTop: "40px" }}>

      <h2>AI Analysis</h2>

      <pre
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "8px"
        }}
      >
        {analysis}
      </pre>

    </div>
  );
}

export default Result;