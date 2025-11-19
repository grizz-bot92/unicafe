import { useState } from "react";

const Button = ({text, onClick}) => {
  return(
    <button onClick={onClick}>
      {text}
    </button>
  )
}

const Display = (props) => <h1>{props.value}</h1>

const StatisticsLine = (props) =>{
  return(
    <tr>
      <td>{props.text}</td> 
      <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) =>{
  if(props.good + props.bad + props.neutral === 0){
    return <p>No feedback given</p>
  }
  const total = props.bad + props.good + props.neutral
  const average = (props.good - props.bad) / total
  const positive = (props.good / total) * 100
  
  return(
    <table>
      <tbody>
        <StatisticsLine text='good' value={props.good}/>
        <StatisticsLine text='neutral' value={props.neutral}/>
        <StatisticsLine text='bad' value={props.bad}/>
        <StatisticsLine text='all' value={total}/>
        <StatisticsLine text='average' value={average}/>
        <StatisticsLine text='positive' value={positive + " %"}/>
      </tbody>
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const setToGood = (newValue) => () => setGood(newValue)
  const setToNeutral = (newValue) => () => setNeutral(newValue)
  const setToBad = (newValue) => () => setBad(newValue)


  return(
    <div>
      <Display value="give feedback"/>
      <Button onClick={setToGood(good + 1)} text='good'/>
      <Button onClick={setToNeutral(neutral + 1)} text='neutral'/>
      <Button onClick={setToBad(bad + 1)} text='bad'/>
      <Display value='Statistics'/>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App; 
