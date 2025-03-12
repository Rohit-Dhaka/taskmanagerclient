import React, { useState } from 'react'

const Navbar = () => {
    const [ show ,setShow] = useState(false)
  return (
    <nav>
        { show ? <>
        <p>Home</p>
        <button>Logout</button>
        
        </>:<>
        
        <button>Login</button>
        
        </>}
    </nav>

  )
}

export default Navbar