import './App.css'
import ListTodoComponent from './Components/ListTodoComponent'
import HeaderComponent from './Components/HeaderComponent'
import FooterComponent from './Components/FooterComponent'

import { BrowserRouter, Routes,Route } from 'react-router-dom'

function App() {
  return (
    <>
       <BrowserRouter>
         <HeaderComponent/>
         <Routes>

          {/* //http://localhost:8080 */}
          <Route  path='/' element = {<ListTodoComponent />}></Route>
          {/* //http://localhost:8080/todos */}
          <Route path='/todos' element={<ListTodoComponent/>} ></Route>


         </Routes>
         {/* <ListTodoComponent/> */}
         <FooterComponent/>
       </BrowserRouter>
    </>
  )
}

export default App
