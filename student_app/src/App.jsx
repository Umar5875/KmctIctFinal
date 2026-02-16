import './App.css'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'

import Add from './components/Add'
import View from './components/View'
function App() {

  return (
    <>
    <NavBar/>  
    <Routes>
  <Route path="/add" element={<Add />} />
  <Route path="/view" element={<View />} />
</Routes>

  
       
      
    </>
  )
}

export default App