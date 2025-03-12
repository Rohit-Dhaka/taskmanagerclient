 

 import axios from 'axios'
import React, { useState } from 'react'

const Login = () => {
    
    const [email,setEmail]= useState('')
    const [ password,setPassword] = useState('')
    const [message,setMessage] = useState('')

    const handleSubmit = async (e) =>{
        e.preventDefault()
        try{
            
            const response = await axios.post('http://localhost:3000/api/v1/auth/login' ,{email,password})
            const token = localStorage.getItem('token')
            console.log(token)
            setMessage(response.data.msg)            
            setEmail('')
            setPassword('')
        }
        catch(error){
            console.log(error)
        }
    }
  return (
    <section>
        <form onSubmit={handleSubmit}>
            
            <input type="email" placeholder='email' value={email} onChange={(e)=> setEmail(e.target.value)} />
            <input type="password" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)} />
            {message && <p>{message}</p>}
            <input type="submit" value='Login' />
        </form>
    </section>
  )
}

export default Login