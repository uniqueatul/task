
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom';

function Read() {
    const [data , setdata] = useState([]);

    useEffect(() =>{
        axios.get("https://68c489ab81ff90c8e61c80df.mockapi.io/fakeData")
        .then((res) =>setdata(res.data) )
        .catch((error) => console.log("error throw" , error) )
    });



  return (

    <div>
        <h1>Read</h1>

        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>Action</th>
                </tr>
            </thead>

          
          <body>
            {data.map((item) => (
                <tr key={item.id}>
                   
                        <td>  {item.id}     </td>
                 
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>
                      
                        <Link to={`/update/${item.id}`}> 
                        <button>Edit</button>
                         </Link>

                        <Link to={`/delete/${item.id}`}>


                        <button>delete</button>
                        
                         </Link>
                    </td>
                    
                    
                </tr>

            ))}
          </body>


        </table>

        <br />
        <Link to="/">Add new</Link>


    </div>
  )
}

export default Read