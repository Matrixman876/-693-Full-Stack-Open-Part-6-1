import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Button = ({ onClick, text }) => (
  <button onClick={onClick} style={{ marginRight: 8 }}>{text}</button>
)

const Statistics = ({ good, ok, bad }) => {
  const total = good + ok + bad
  if (total === 0) {
    return <div>No feedback given</div>
  }
  const average = (good - bad) / total
  const positive = (good / total) * 100
  return (
    <div>
      <div>good {good}</div>
      <div>ok {ok}</div>
      <div>bad {bad}</div>
      <div>all {total}</div>
      <div>average {average.toFixed(2)}</div>
      <div>positive {positive.toFixed(2)} %</div>
    </div>
  )
}

export default function App() {
  const dispatch = useDispatch()
  const { good, ok, bad } = useSelector(state => state)

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>give feedback</h1>
      <div style={{ marginBottom: 12 }}>
        <Button onClick={() => dispatch({ type: 'GOOD' })} text="good" />
        <Button onClick={() => dispatch({ type: 'OK' })} text="ok" />
        <Button onClick={() => dispatch({ type: 'BAD' })} text="bad" />
        <Button onClick={() => dispatch({ type: 'RESET' })} text="reset" />
      </div>

      <h2>statistics</h2>
      <Statistics good={good} ok={ok} bad={bad} />
    </div>
  )
}
