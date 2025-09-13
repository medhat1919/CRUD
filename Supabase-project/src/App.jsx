 import React from 'react'
 import Navpar from './Components/Navpar/Navpar'
 import './App.css'
  import Home from './pages/Home/Home'
  import Create from './pages/Createsmoothie/Create'
 import { Route, Routes } from 'react-router-dom'
  import Update from './pages/Update/Update'
 
 const App = () => {
   return (
     <div>
      <Navpar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/:id" element={<Update />} />
      </Routes>
     </div>
   )
 }

 export default App
      
