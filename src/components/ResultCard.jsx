import React from "react"

const ResultCard = ({ title, result }) => {
  return (
    <div className="card">
      <h2>{title}</h2>

      <p>
        <strong>Sorted Array:</strong>
      </p>

      <div className="output">
        {result.sorted.join(", ")}
      </div>

      <p>
        <strong>Comparisons:</strong>
        {result.comparisons}
      </p>

      <p>
        <strong>Execution Time:</strong>
        {result.executionTime} ms
      </p>

      <p>
        <strong>Complexity:</strong>
        {result.complexity}
      </p>
    </div>
  )
}

export default ResultCard