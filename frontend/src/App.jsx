
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Task_1 } from './component/Task_1'
import { ProvidedContext } from './Context/CreateContext'
import { Task_2 } from './component/Task_2&3'




function App() {
  

  return (
    <>
      <ProvidedContext>
        <Routes>
          <Route path='/' element={<Task_1/>} />
          <Route path='/task2' element={<Task_2/>} />
        </Routes>
      </ProvidedContext>
     
    </>
  )
}

export default App
