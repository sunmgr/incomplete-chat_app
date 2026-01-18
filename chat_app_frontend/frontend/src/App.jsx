
import './App.css'
import {Register} from './Components/Register.jsx';
import { Routes, Route } from 'react-router-dom';
import Login from './Components/Login.jsx';
import  ChatArea  from './Components/ChatArea.jsx';
import  SideBar from './Components/SideBar.jsx';

function App() {
  

  return (
    <>
    <div className='chat-container'>
      <SideBar />
      <ChatArea />
    </div>
    {/* <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes> */}
    </>
  )
}

export default App
