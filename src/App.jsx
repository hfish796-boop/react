import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {AlignHorizontalJustifyEnd} from "lucide-react";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button className='btn'>Home<AlignHorizontalJustifyEnd /></button>
      
    </>
  )
}

export default App
