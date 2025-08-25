import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NaturalNumber from './natural_number.jsx'
import CheckArmStrongNumber from './checkArmStrongNumber.jsx'
import Factorial from './factorial.jsx'

function App() {
  
  return (
    <>
      <div>
        <p>Natural Numbers From 1 to N</p>
        <NaturalNumber />
        <hr />
        <p>Armstrong number checker</p>
        <CheckArmStrongNumber />
        <hr />
        <p>Factorial of N</p>
        <Factorial />
      </div>
    </>
  )
}

export default App
