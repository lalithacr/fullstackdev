import React, { useState } from 'react'
import axios from'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const [firstname,setFirstname]=useState("")
    const [lastname,setLastname]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [confirmpassword,setConfirmpassword]=useState("")
    const [Registernumber,setRegisternumber]=useState("")
    const [phonenumber,setPhonenumber]=useState("")
    const [address,setAddress]=useState("")
    const [Message,setMessage]=useState("")
    const api=process.env.REACT_APP_URL
    console.log(api)
    const navigate=useNavigate();
    const handlesubmit=(e)=>{
      e.preventDefault();
      const data={
        firstname,lastname,email,password,confirmpassword,Registernumber,phonenumber,address
        
      }
      console.log(data)
      axios.post(`${api}data/`,data)
      .then((response)=>{
        setMessage(response.data.Message)

      })
      .catch((error)=>{
        setMessage(error.Message)

      })
        

    }
const handleLogin=()=>{
  navigate('/log')
  
}    
  return (
    <div>
        <center>
            <h1>Register page</h1>
        <form onSubmit={handlesubmit}>
            <label htmlFor="firstname">firstname:</label>
            <input type='text'placeholder='Enter your Firstname'id='firstname' value={firstname} onChange={(e) => setFirstname(e.target.value)} required/><br></br>
            <label htmlFor="lastname">lastname:</label>
            <input type='text'placeholder='Enter your lastname'id='lastname' value={lastname} onChange={(e) => setLastname(e.target.value)} required/><br></br>
            <label htmlFor="email">email:</label>
            <input type='text'placeholder='email'id='email'value={email} onChange={(e) => setEmail(e.target.value)} required/><br></br>
            <label htmlFor="password">password:</label>
            <input type='text'placeholder='password'id='password'value={password} onChange={(e) => setPassword(e.target.value)} required/><br></br>
            <label htmlFor="confirmpassword">Confirmpassword:</label>
            <input type='text'placeholder='Confirmpassword'id='confirmpassword'value={confirmpassword} onChange={(e) => setConfirmpassword(e.target.value)} required/><br></br>
            <label htmlFor="Registernumber">Registernumber:</label>
            <input type='text'placeholder='Enter your Registernumber'id='Registernumber' value={Registernumber} onChange={(e) => setRegisternumber(e.target.value)} required/><br></br>
            <label htmlFor="phonenumber">phonenumber:</label>
            <input type='text'placeholder='phonenumber'id='phonenumber'value={phonenumber} onChange={(e) => setPhonenumber(e.target.value)} required/><br></br>
            <label htmlFor="address">address:</label>
            <input type='text'placeholder='address'id='Address'value={address} onChange={(e) => setAddress(e.target.value)} required/><br></br>
             
        <button>Register</button>
        {Message && <p>{Message}</p>}
        </form>
        <button onClick={handleLogin}>Login</button>
         </center>
    </div>
  )
}

export default Register