
import './App.css'
import Signup from './components/Signup'
import Login from './components/Login'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'

function App() {
  

  return (
    <>
    <Routes>      
      <Route path='/' element={<Navbar/>} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/login' element={<Login/>} />
    </Routes>
   
     
    </>
  )
}

export default App
