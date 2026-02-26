import { useEffect } from "react";
import { useState } from "react";

function Counter(){

const [count,setCount] = useState(0)
const [step,setStep] = useState(1)

const [countHistory,setCountHistory] = useState([])

useEffect(() => {

  if(countHistory){
    setCountHistory([...countHistory,count])
  }
},[count])

  return(
    <div id="card" style={{border:"2px solid black", padding:"20px", borderRadius:"10px"}}>
      <p>Counter</p>
      <p>Current Count: <span>{count}</span></p>
      <div id="buttons" style={{gap:"10px"}}>
      <button onClick={()=>setCount(count-step)}>decrement</button>
      <button onClick={()=>setCount(count+step)}>increment</button>
      <button style={{backgroundColor:"red", color:"white"}}
      onClick={()=>setCount(0)}>reset</button>
      </div>
      <p id="numInput">Step Value: <input type="number" min={1} style={{maxWidth:"50px", marginLeft:"5px"}} value={step} 
      onChange={(e)=>setStep(Number(e.target.value))}/></p>
      <p><i>changes saved</i></p>
      <p><i>saving to local storage...</i></p>
      <div id="countHistory">
      <p>count history</p>
      <ul>
        {countHistory.map((number,index) => <li key={index}>{number}</li>)}
      </ul>
      </div>
      <p style={{fontSize:".8rem"}}><i>Use ArrowUp to increment and ArrowDown to decrement.</i></p>
    </div>
  );
}

export default Counter