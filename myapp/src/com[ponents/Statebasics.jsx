import React, { useState } from 'react'


const StateBasics = () => {


    var[name,setName]=useState("Adarshin")
    var[a,seta]=useState()


    const inputHandler=(e)=>{
        console.log(e.target.value)
        setName(e.target.value)
    }


    const submit=()=>{
        seta(name)
    }


  return (
    <div>
        <h1>welcome {a}</h1>
        <input class='rounded outline p-2'  type="text"
        placeholder='enter your Name' onChange={inputHandler} />
        <br /><br />


        <button class="bg-red-600 outline rounded
        p-2 text-white" onClick={submit}>Submit</button>
    </div>
  )
}
export default StateBasics

