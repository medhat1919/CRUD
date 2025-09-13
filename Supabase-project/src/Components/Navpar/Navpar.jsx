import React from 'react'
import './Navpar.css'
import { Link } from 'react-router-dom'

const Navpar = () => {
  return (
    <div className='navpar'>
    <h1>Supabase Smoothies</h1>
    <div className="btn">
  <Link to={"/"}><button>Home</button></Link>  
  <Link to={"/create"}><button>Create </button></Link>
    </div>
    <hr />
    </div>
  )
}

export default Navpar