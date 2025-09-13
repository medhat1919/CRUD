import React from 'react'
import './Create.css'
import { supabase } from '../../../Utils/Supabase'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import { Link } from 'react-router-dom'

const Create = () => {
  const [Title, setTitle] = useState('')
  const [Method, setMethod] = useState('')
  const [Rating, setRating] = useState('')
  const [formError, setFormError] = useState(null)
  const navigate = useNavigate()
   const handleSubmit = async (e) => {
    e.preventDefault()
    if (!Title || !Method || !Rating) {
      setFormError('Please fill in all the fields correctly')
      return
    }



    const { data, error } = await supabase
      .from('smoothies')
      .insert([{ Title, Method, Rating }])
    if (error) {
      console.error('Error creating smoothie:', error)
      setFormError('Could not create smoothie')
    } else{
      setFormError(null)
    }
    if (data) {
      console.log('Smoothie created:')
      navigate('/')
    }
    handleSubmit()
  }

  return (
    <div className="create">
<form  onSubmit={handleSubmit} className="form">

<label htmlFor="title"></label>
<input type="text" id="title"  value={Title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />


<label htmlFor="method"></label>
<textarea id="method" value={Method} type="textarea" onChange={(e) => setMethod(e.target.value)} placeholder="Method" />


<label htmlFor="rate"></label>
<input type="number" id="rate" value={Rating} onChange={(e) => setRating(e.target.value)} placeholder="Rating" />



<button type="submit">Create Smoothie</button>

{formError && <p className="error">{formError}</p>}

</form>










    </div>
  )
}

export default Create