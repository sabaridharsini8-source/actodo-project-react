import Header from './components/Header.jsx';
import Card from './components/Card.jsx';
import TodoContainer from './components/TodoContainer.jsx';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Landing from './pages/Landing.jsx'
import { useState } from 'react';


function App()
{
  const[users,setusers] = useState(
        [
            {
                username : "sabari",
                password : "123"
            },

            {
              username:"abc",
              password:"123"
            }
        ]
    )

  return(
    <div>
    <BrowserRouter>

    <Routes>
    <Route path='/' element={<Login users={users} setusers={setusers}/>}></Route>
    <Route path='/signup' element={<Signup users={users} setusers={setusers}/>}></Route>
    <Route path='/landing' element={<Landing/>}></Route>
    </Routes>

    </BrowserRouter>
  </div>
  )
}


export default App;
