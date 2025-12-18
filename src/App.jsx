import { useDispatch, useSelector } from "react-redux"
import { decreament, increament } from "./features/Counter/counterSlice"


function App() {


  const count= useSelector((state)=> state.counter.value)

  const dispatch=useDispatch()

  function handleIncreamentClick() {
      dispatch(increament())
  }

  function hanndleDecreamentClick() {
     dispatch(decreament())
  }

  return (
<div className="container">
  <button onClick={handleIncreament}>+</button>
  <p>Count: {count}</p>
  <button onClick={hanndleDecreamentClick}>-</button>

</div>
  )
}

export default App
