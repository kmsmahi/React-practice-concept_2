import { Suspense } from 'react'
import Bottles from './components/bottles/bottles';
import './App.css'
const bottlesPromise=fetch('./bottles.json')
.then(res=>res.json());
function App() {
  

  return (
    <>
      
      <h1>Vite + React</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>
      }>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
      
    </>
  )
}

export default App
