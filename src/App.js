 import React from 'react'
 import {BrowserRouter as Router, Route,Routes} from 'react-router-dom'
 import Home from './pages/home' 
 import Manu from './pages/manu'
 import Orders from './pages/orders'
import Admin from './pages/admin'
import Viewitem from './comp/viewitem' 
import AddItem from './comp/add_item'
 
 const App = () => {
   return (
     <Router>
      <Routes>
        <Route path="/viewitem/:id" element={<Viewitem />} />
        <Route path='/' element={<Home/>}></Route>
        <Route path='/manu' element={<Manu/>}></Route>
        <Route path='/orders' element={<Orders/>}></Route>
      </Routes>

      <Routes>
        <Route path='/admin' element={<Admin/>}></Route>     {/*TODO */}
        <Route path='/admin/add-item' element={<AddItem/>} />
        <Route path='/admin/delete-item' element={<></>} />
        <Route path='/admin/update-item' element={<></>} />
      </Routes>

      <Routes>
        <Route path='/login' element={<></>}></Route>  {/* TODO */}
      </Routes>

     </Router>  
   )
 }
 
 export default App