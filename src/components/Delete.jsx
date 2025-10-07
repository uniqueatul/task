 import axios from 'axios';
import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
 
 function Delete() {

  const {id} = useParams();
  const navigate = useNavigate();


  useEffect(() =>{
    axios.delete(`https://68c489ab81ff90c8e61c80df.mockapi.io/fakeData/${id}`)
    .then(() =>{
      alert("delete")
      navigate("/read");
    })
    .catch(() =>{
      console.error("delete" , error);
      navigate('/read')
    })
   } , [id , navigate])


   return (
     <div>
      <h1>delete</h1>
     </div>
   )
 }
 
 export default Delete;