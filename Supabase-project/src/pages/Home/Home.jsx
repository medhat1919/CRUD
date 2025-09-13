import React from 'react'
import './Home.css'
import { supabase } from '../../../Utils/Supabase'
import Smoothies from '../../Components/Smoothies/Smoothies'
import { useEffect, useState } from 'react'

const Home = () => {
  const [smoothies, setSmoothies] = useState(null)
  const [error, setError] = useState(null)
  const [order, setOrder] = useState('created_at')

  const handleDelete = async (id) => {
  setSmoothies(prev=>{
    return prev.filter(item=>item.id !== id)
  })}

 useEffect(() => {
const fetshData=async()=>{
  const { data, error } = await supabase
  .from('smoothies')
  .select()
  .order(order,{ascending:true})
  if (error) {
    setError('Could not fetch the smoothies')
    setSmoothies(null)
  }
  if (data) {
    setSmoothies(data)
    setError(null)
  }
}
  fetshData()




 }, [ order])

  return (
    <div className="home">
     {error && <p>{error}</p>}
<div className="map">
      <div className="order">
        <button onClick={() => setOrder('created_at')}>Time Created</button>
        <button onClick={() => setOrder('Title')}>Title</button>
        <button  onClick={() => setOrder('Rating')}>Rating</button>
{order}




      </div>
     <div className="grid">
     {smoothies && smoothies.map((smoothie) => {
      return <Smoothies key={smoothie.id} smoothie={smoothie} onDelete={handleDelete} />
      
     })}
     </div>
     </div>
    </div>
  )
}

export default Home