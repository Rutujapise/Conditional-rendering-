import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 const [ user,setUser]=useState('Rutuja')
 const [isLoggedIn, setLoggedIn] = useState(false); 
  return (
    <>
      {isLoggedIn ? 
        <h1 className='greenBox'>User is Logged In</h1>
       : 
        <h1 className='blueBox'>Please Login</h1>
      }

      <button onClick={() => setLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      <h1 className={`${isLoggedIn ? 'greenBlock' : 'blueBlock'}`}>
        Best Style In Focus
      </h1>

      <h1>{isLoggedIn && <span>{user}</span>}</h1>
    </>
  );
}


export default App
