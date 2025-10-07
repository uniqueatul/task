import { BrowserRouter, Route, Routes } from 'react-router-dom'


import './App.css'

import Create from './components/Create'
import Read from './components/Read'
import Update from './components/Update'
import Delete from './components/Delete'


function App() {

  

  return (
   
   
    
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Create/>} />
      <Route path='/read' element={<Read/>} />
      <Route path='/update/:id' element={<Update/>} />
      <Route path='/delete/:id' element={<Delete/>} />
    </Routes>
    
    
    </BrowserRouter>
    

    
      
  )
}

export default App
