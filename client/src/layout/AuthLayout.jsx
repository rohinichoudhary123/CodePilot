import  { useState } from 'react'
import SingUp from '../pages/SingUp'
import Login from '../pages/Login'

const AuthLayout = () => {
    const [toggle, setToggle] = useState(false)
  return (
    <div className=' h-screen bg-[#1E1E1E] flex items-center justify-center '>
        { toggle ? (<SingUp setToggle={setToggle}/>) : <Login setToggle={setToggle}/> }
    </div>
  )
}

export default AuthLayout