import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Login from './Login';
import {useForm } from 'react-hook-form';


export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    // Handle signup logic here
    console.log('Signup:', { name, email, password });
    // Redirect to home or login
    window.location.href = '/';
  };

  return (
    <>
    <div className='flex justify-center items-center h-screen'>
       <div className="border-[2px] shadow-md p-5 rounded-md w-90 max-w-md">
  <div className="">
    
    <form onSubmit={handleSignup}>
    
    <h3 className="font-bold text-lg">Signup !
      <Link to="/" className="btn btn-sm btn-circle btn-ghost  ml-50">✕</Link>
    </h3>
         
    <div className='mt-4'>
        <span>Name</span><br />
        <input type="text" autoComplete="name" placeholder="Enter your full Name" className="input input-bordered w-full max-w-xs mt-2" value={name} onChange={(e) => setName(e.target.value)} required />
    </div>
    <div className='mt-4'>
        <span>E-mail</span><br />
        <input type="email" autoComplete="email" placeholder="Enter your email" className="input input-bordered w-full max-w-xs mt-2" value={email} onChange={(e) => setEmail(e.target.value)} required />
    </div>
    <div className='mt-4'>
        <span>Password</span><br />
        <input type="password" autoComplete="new-password" placeholder="Enter your password" className="input input-bordered w-full max-w-xs mt-2" value={password} onChange={(e) => setPassword(e.target.value)} required />
    </div>
    <div className="flex justify-around mt-4">
      <button type="submit" className="bg-pink-500 text-white px-3 py-1 hover:bg-pink-700 duration-300 rounded-md cursor-pointer">Signup</button>
    </div>
    </form>
    <p className="">
      Have account?{" "}
      <button type="button"
        className="underline text-blue-500 cursor-pointer"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("my_modal_3").showModal();
        }}
      >
        Login
      </button>
    </p>
  </div>
</div>
    </div>
    <Login />
    </>
  )
}
