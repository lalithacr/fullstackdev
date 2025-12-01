import React, { useState } from 'react'
import axios from'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [Message,setMessage]=useState("")
    const navigate=useNavigate();

    const api=process.env.REACT_APP_URL
    console.log(api)
    const handlesubmit=(e)=>{
      e.preventDefault();
      const data={
        email,password
        
      }
      console.log(data)
      axios.post(`${api}login/`,data)
      .then((response)=>{
        const msg=response.data.Message
        if(msg==="Login successsfull"){
          navigate('/home',{state:{email}})
        }else{
           setMessage(response.data.Message)

        }
      })
      .catch((error)=>{
        setMessage(error.Message)

      })
    }    
  return (
    <div>
       <center>
            <h1>Login page</h1>
        <form onSubmit={handlesubmit}>
            <label htmlFor="email">email:</label>
            <input type='text'placeholder='email'id='email'value={email} onChange={(e) => setEmail(e.target.value)} required/><br></br>
            <label htmlFor="password">password:</label><br></br>
            <input type='text'placeholder='password'id='password'value={password} onChange={(e) => setPassword(e.target.value)} required/><br></br>
             <button>LOGIN</button>
        {Message && <p>{Message}</p>}
        </form>
        </center>
    </div>
  )
}

export default Login
