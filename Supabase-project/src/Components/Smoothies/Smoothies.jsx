import React from 'react'
import './Smoothies.css'
import { Link } from 'react-router-dom'
import { supabase } from '../../../Utils/Supabase'

const Smoothies = ({smoothie,onDelete}) => {

  const handleDelete = async () => {
    const { data, error } = await supabase
      .from('smoothies')
      .delete()
      .eq('id', smoothie.id)
       
    if (error) {
      console.error('Error deleting smoothie:', error)
    } else {
      console.log('Smoothie deleted:', data)
      onDelete(smoothie.id)
    }
  }



  return (
    <div className="smoothies">
        <h3>{smoothie.Title}</h3>
        <p>{smoothie.Method}</p>
        <div className="rating">{smoothie.Rating}</div>
<div className="btn">
        <Link to={`/${smoothie.id}`} ><button>Edit</button></Link>
          </div>
      <div className="del">
          <button onClick={handleDelete}>Delete</button>
      </div>
        
    </div>
  )
}

export default Smoothies