import axios from 'axios'
import React, { useState } from 'react'

const Signup = () => {
    const [ name, setName] = useState('')
    const [email,setEmail]= useState('')
    const [ password,setPassword] = useState('')
    const [message,setMessage] = useState('')

    const handleSubmit = async (e) =>{
        e.preventDefault()
        try{
            
            const response = await axios.post('http://localhost:3000/api/v1/auth/signup' ,{name,email,password})
            setMessage(response.data.msg)
            setName('')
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
            <input type="text" placeholder='name' value={name} onChange={(e)=> setName(e.target.value)} />
            <input type="email" placeholder='email' value={email} onChange={(e)=> setEmail(e.target.value)} />
            <input type="password" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)} />
            {message && <p>{message}</p>}
            <input type="submit" />
        </form>
    </section>
  )
}

export default Signup