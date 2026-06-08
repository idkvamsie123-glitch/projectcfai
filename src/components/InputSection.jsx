import React from "react"

const InputSection = ({ input, setInput, handleSort }) => {
  return (
    <div className="input-section">
      <textarea
        rows="4"
        value={input}
        placeholder="Enter numbers separated by commas"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSort}>
        Analyze Sorting Algorithms
      </button>
    </div>
  )
}

export default InputSection