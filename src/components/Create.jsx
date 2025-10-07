import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Create() {
const [name , setname] = useState("")
const[email , setemail] = useState("")
const navigate = useNavigate();


const handleCreate = async (e) => {
    e.preventDefault();

    try{
         await axios.post("https://68c489ab81ff90c8e61c80df.mockapi.io/fakeData" , {name , email})
         alert('data post');
         setname("");
         setemail("");
         navigate('/read')
         setemail("");
         setname("");
         


  
    


    }
    catch (err)  {console.log("error  occurd" , err)

    }

    


}



return (
  <div>
       <div>Create</div>

       <form onSubmit={handleCreate}> 
         <input type="text"
         placeholder='enter your name'
         value={name}
         onChange={(e) => setname(e.target.value)}
         />
         <br />

         <input type="email"
         placeholder='enter your name'
         value={email}
         onChange={(e) => setemail (e.target.value)}
         />

         <br />

         <button type='submit'>Add</button>
       </form>
  </div>
)
}

export default Create