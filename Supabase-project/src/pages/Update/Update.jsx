import React from 'react'
import './Update.css'
import { supabase } from '../../../Utils/Supabase'
import { useState, useEffect } from 'react'
import {useNavigate} from 'react-router-dom'
import { useParams } from 'react-router-dom'
 


const Update = () => {
const [Title, setTitle] = useState('')
const [Method, setMethod] = useState('')
const [Rating, setRating] = useState('')
const [formError, setFormError] = useState(null)
const navigate = useNavigate()
const { id } = useParams()

const hadleUpdate = async (e) => {
    e.preventDefault()
    if (!Title || !Method || !Rating) {
        setFormError('Please fill in all the fields correctly')
        return
    }
    const { data, error } = await supabase
        .from('smoothies')
        .update({ Title, Method, Rating })
        .eq('id', id)
    if (error) {
        setFormError('Please fill in all the fields correctly')
    } else {
        setFormError(null)
        if (data) {
            console.log('Smoothie updated:', data)
            navigate('/')
    }
    }
    }



useEffect(() => {

    const fetchSmoothie = async () => {
        const { data, error } = await supabase
            .from('smoothies')
            .select()
            .eq('id', id)
            .single()
        if (error) {
            console.error('Error fetching smoothie:', error)
            navigate('/')   
     }

else {
            setTitle(data.Title)
            setMethod(data.Method)
            setRating(data.Rating)
            setFormError(null)
        }
        
            
}   
fetchSmoothie()}, [id, navigate])  

  return (
    <div className="update">
<form   className="form" onSubmit={hadleUpdate}>

<label htmlFor="title"></label>
<input type="text" id="title"  value={Title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />


<label htmlFor="method"></label>
<textarea id="method" value={Method} type="textarea" onChange={(e) => setMethod(e.target.value)} placeholder="Method" />


<label htmlFor="rate"></label>
<input type="number" id="rate" value={Rating} onChange={(e) => setRating(e.target.value)} placeholder="Rating" />



<button type="submit">Edit Smoothie</button>

{formError && <p className="error">{formError}</p>}

</form>










    </div>  )
}

export default Update