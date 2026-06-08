import { useState } from "react"
import "./App.css"

import InputSection from "./components/InputSection"
import ResultCard from "./components/ResultCard"

import { bubbleSort } from "./algorithms/bubbleSort"
import { mergeSort } from "./algorithms/mergeSort"

function App() {
  const [input, setInput] = useState("")
  const [bubbleResult, setBubbleResult] = useState(null)
  const [mergeResult, setMergeResult] = useState(null)

  const handleSort = () => {
    const numbers = input
      .split(",")
      .map(num => Number(num.trim()))
      .filter(num => !isNaN(num))

    if (!numbers.length) {
      alert("Please enter valid numbers")
      return
    }

    setBubbleResult(bubbleSort(numbers))
    setMergeResult(mergeSort(numbers))
  }

  return (
    <div className="container">
      <h1>
        Bubble Sort vs Merge Sort Analyzer
      </h1>

      <InputSection
        input={input}
        setInput={setInput}
        handleSort={handleSort}
      />

      <div className="results">
        {bubbleResult && (
          <ResultCard
            title="Bubble Sort"
            result={bubbleResult}
          />
        )}

        {mergeResult && (
          <ResultCard
            title="Merge Sort"
            result={mergeResult}
          />
        )}
      </div>
    </div>
  )
}

export default App