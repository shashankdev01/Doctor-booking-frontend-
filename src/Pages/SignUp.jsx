import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';



function SignUp() {

  const {backendUrl,setToken,token} = useContext(AppContext);
  const [state, setState] = useState('signUp')
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if(state === 'signUp') {
        const {data} = await axios.post(backendUrl + '/api/user/register',{name,email,password})
        if(data.success){
          localStorage.setItem('token',data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
         const {data} = await axios.post(backendUrl + '/api/user/logIn',{email,password})
        if(data.success){
          localStorage.setItem('token',data.token)
          setToken(data.token)
          
        } else {
          toast.error(data.message)
        }
      }

    } catch (error) {
       toast.error(error.message)
    }

  }
  useEffect(() => {
    if(token) {
      navigate('/')
    }
    if(!token) {
      navigate('/login')
    }
  },[token])
  return (
    <form onSubmit={handleSubmit} className=' min:h-[90vh] flex justify-center    '>
      <div className='flex flex-col  h-[490px] w-[400px] border-4 bg-white border-red-900 gap-4 rounded-lg mt-6 p-8 shadow-2xl hover:scale-105 transition-all duration-300'>
        <h1 className='text-red-900 font-bold text-center text-xl '> {state === 'signUp' ? 'Create Account' : 'Log In'} </h1>
        <p className=' text-red-900 text-l text-center '>Please {state === 'signUp' ? 'sign up ' : 'log In'} to book you appointment </p>
        {
          state === 'signUp' && <div className=' '>
            <label className=' font-bold text-red-900 text-l'>Username:</label><br />
            <input className=' hover:scale-105 transition-all duration-300  border-2 w-full p-1 border-red-900' required name='name' type='text' onChange={(e) => setName(e.target.value)} value={name} placeholder='enter user name ' />
          </div>
        }

        <div className=' '>
          <label className='font-bold text-red-900 text-l '>Email :</label><br /><input className=' hover:scale-105 transition-all duration-300 border-2 w-full p-1 border-red-900' required name='email' type='text' onChange={(e) => setEmail(e.target.value)} value={email} placeholder='enter email ' />
        </div>
        <div className='  '>
          <label className='font-bold text-l text-red-900 '>Password:</label> <br /><input className='p-1 hover:scale-105 transition-all duration-300  border-2 border-red-900 w-full' required name='password' type='text' onChange={(e) => setPassword(e.target.value)} value={password} placeholder='enter password ' />
        </div>
        <div>

        </div>
        <button type='submit' className='font-bold hover:scale-105 transition-all duration-300 w-full text-l text-red-900 hover:text-white hover:bg-red-700 rounded-full border-2 border-red-900 bg-white p-1'>{state === 'signUp' ? 'create Account' : 'Log In'}</button>
        {
          state === 'signUp'
            ? <p className='text-red-900 text-l  '> already have an account ?<span className='hover:scale-105 transition-all duration-300 text-blue-700 cursor-pointer font-bold' onClick={() => setState('logIn')}>LogIn  </span>  </p>
            : <p className='text-red-900  text-l   '>don't have any account? <span className='hover:scale-105 transition-all duration-300 text-blue-700 cursor-pointer font-bold' onClick={() => setState('signUp')}>signUp</span></p>
        }
      </div>

    </form>
  )
}

export default SignUp
