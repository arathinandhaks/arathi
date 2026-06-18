import React, { useState } from 'react'


const Counter = () => {
    var[a, seta]=useState(0)
    const add=()=>{
      seta(a+1)
    }
    const sub=()=>{
      seta(a-1)
    }


  return (
    <div>
        <h2>count:{a}</h2>


        <button class="bg-green-600 outline rounded
        px-6 py-2 text-white" onClick={add}> + </button> &nbsp;


        <button class="bg-red-600 outline rounded
        px-6 py-2 text-white" onClick={sub}> - </button>
    </div>
  )
}


export default Counter

