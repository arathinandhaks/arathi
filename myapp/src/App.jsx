import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './com[ponents/Login'
import Signup from './com[ponents/Signup'
import Navbar from './com[ponents/Navbar'
import { Route, Routes } from 'react-router-dom'
import Table from './com[ponents/Table'
import Statebasics from './com[ponents/Statebasics'
import Counter from './com[ponents/counter'
import Product from './com[ponents/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>

    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/' element={<Signup/>}/>
      <Route path='/tab' element={<Table/>}/>
      <Route path='/state' element={<Statebasics/>}/>
      <Route path='/count' element={<Counter/>}/>
      <Route path='/card' element={<Product/>}/>
     </Routes>
    
    </>
  )
}

export default App
