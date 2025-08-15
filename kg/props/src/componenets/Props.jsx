import React from 'react'
let Props=({name,age})=>{
  return(
    <div className='text-xl  font-bold border-double border-4 rounded-lg  bg-slate-50  p-20 m-8      border-emerald-500 '>
<h1>Enter your name: {name}</h1>
<h2>Age: {age}</h2>
</div>)
}
export default Props;
