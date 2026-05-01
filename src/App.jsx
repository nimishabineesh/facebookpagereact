import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Inputpart from './component/Inputpart.jsx'
//import './App.css'

function App() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [username, setName] = useState("");

  function userlogin() {
    if (!username) {
      setMessage("Enter Username / Email / Phone");
      return;
    }

    if (!password) {
      setMessage("Enter Password");
      return;
    }
    if(username.length < 8){
      setMessage("Enter valid username");
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be minimum 6 characters");
      return;
    }
    else{
    setMessage("Login Successful");
  }
  }
  return (
    <>
       <Inputpart username={username} password={password}
        setName={setName} setPassword={setPassword}
        userlogin={userlogin} message={message}/>
  
    </>
  )
  }
export default App
