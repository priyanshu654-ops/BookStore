import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login:', { email, password });
    // Close modal
    document.getElementById("my_modal_3").close();
  };

  return (
   <>
    <div>
      <dialog id="my_modal_3" className="modal modal-small sm:modal-middle">
  <div className="modal-box">
    <form onSubmit={handleLogin}>
      {/* if there is a button in form, it will close the modal */}
      <button type="button" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById("my_modal_3").close()}>✕</button>
    
    <h3 className="font-bold text-lg">Login !</h3>
    
    <div className='mt-4'>
        <span>E-mail</span><br />
        <input type="email" autoComplete="email" placeholder="Enter your email" className="input input-bordered w-full max-w-xs mt-2" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        <br />
        </div>
        
        <div className='mt-4'>

        <span >Password</span><br />
        <input type="password" autoComplete="current-password" placeholder="Enter your password" className="input input-bordered w-full max-w-xs mt-2" value={password} onChange={(e) => setPassword(e.target.value)} required/>
    </div>
    <div className="flex justify-around mt-4">
      {/* if there is a button with 'modal-close' class, it will close the modal */}
      <button type="submit" className="bg-pink-500 text-white px-3 py-1 hover:bg-pink-700 duration-300 rounded-md cursor-pointer">Login</button>
      <p>Not registered yet?<Link to='/signup' className='text-blue-500 cursor-pointer'>Signup</Link></p>
    </div>
    </form>

  </div>
</dialog>
    </div></>
  )
}
