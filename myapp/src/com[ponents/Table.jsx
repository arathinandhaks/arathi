import axios from 'axios'
import React, { useState } from 'react'


const Table = () => {
     var[user,setuser]=useState([])


    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=>{
        console.log(res.data)
        setuser(res.data)
    })
  return (
    <div>
        <div  class="flex flex-col items-center p-4">
        <h2>Table</h2>
        <table class="border border-gray-300">
            <tr>
                <th class="border p-2">Name</th>
                <th class="border p-2">username</th>
                <th class="border p-2">city</th>
                <th class="border p-2">email</th>
            </tr>
            {user.map((val)=>{
                return(
            <tr>
                <td class="border p-2">{val.name}</td>
                <td class="border p-2">{val.username}</td>
                <td class="border p-2">{val.address.city}</td>
                <td class="border p-2">{val.email}</td>
            </tr>
            )
            })}


        </table>
    </div>
    </div>
  )
}


export default Table


