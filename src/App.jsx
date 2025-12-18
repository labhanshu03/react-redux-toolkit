import { useDispatch, useSelector } from "react-redux"
import { decreament, increament, increamentByAmount } from "./features/Counter/counterSlice"
import { useState } from "react"


function App() {
   const [amount, setAmount]= useState(0)


  const count= useSelector((state)=> state.counter.value)

  const dispatch=useDispatch()

  function handleIncreamentClick() {
      dispatch(increament())
  }

  function hanndleDecreamentClick() {
     dispatch(decreament())
  }


  function handleIncAmountClick(){
    dispatch(increamentByAmount(amount))
  }



  return (
<div className="container">
  <button onClick={handleIncreamentClick}>+</button>
  <p>Count: {count}</p>
  <button onClick={hanndleDecreamentClick}>-</button>
  <input type="Number" value={amount} placeholder="enter amount" onChange={(e)=>setAmount(e.target.value)}/>
  <button onClick={handleIncAmountClick}>click me</button>
</div>
  )
}

export default App
