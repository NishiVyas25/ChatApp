import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import './App.css'

//components
import Chat from './components/Chat';
import Conversations from './components/Conversations';
import CreateConversation from './components/CreateConversation';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  return (
    <Router>
      <Routes>
        {
          !token?(
            <>
            <Route path='/register' element={<Register/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='*' element={<Navigate to='/login'/>} />
            </>
          ):(
            <Route path='create-conversation' element={<CreateConversation/>} />
          )
        }
      </Routes>
    </Router>
  )
}

export default App
