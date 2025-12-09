import React from 'react'
import Home from "./home/Home"
import Course from './components/Course'
import Courses from './courses/Courses'
import Signup from './components/Signup'
import {Route,Routes} from 'react-router-dom'
export default function App() {
  return (
    <>
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/course' element={<Courses/>}/>
        <Route path='/signup' element={<Signup/>}/>
        

      </Routes>
    </div></>
  )
}
