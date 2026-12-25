import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Dashboard from "./Dashboard/Dashboard";
import Home from "./Home/Home";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
function App() {
  return (
    <Router>
      <Routes>
        <Route exact path='/' element={<Home/>}>
          <Route index element={<Login/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
        </Route>
        <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>
    </Router>
    
  )
}

export default App
