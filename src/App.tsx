import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import type { AppDispatch, RootState } from './state/store'
import { counterAction } from './state/counter/counter.slide'

function App() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch<AppDispatch>()

  return (
    <>
      <h2>{count}</h2>
      <div>
        <button onClick={()=>dispatch(counterAction.increment())}>Increment</button>
        <button onClick={()=>dispatch(counterAction.incrementAsync(10))}>Increment Async</button>
        <button onClick={()=>dispatch(counterAction.decrement())}>Decrement</button>
        <button onClick={()=>dispatch(counterAction.reset())}>Reset</button>
      </div>
    </>
  )
}

export default App
