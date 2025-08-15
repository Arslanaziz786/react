import { useState,useCallback,useEffect ,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(6)
  const [numberAllowed,setNumberAllowed]=useState(false)
  const [charAllowed,setCharAllowed]=useState(false)
const [password,setPassword]=useState("");
const passwordRef=useRef(null)
const generatePassword=useCallback(()=>{  // callback is used for storage of cache or  for selection of multiple dependancies
  let pass=""
  let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if(numberAllowed)str+= "0123456789"
  if(charAllowed)str+="!@#$%^&*()+_{}~"
for (let i= 1; i<=length; i++) {
  let char=Math.floor(Math.random()*str.length+1)
  pass+=str.charAt(char)
  
}
setPassword(pass);
}
  ,[length,numberAllowed,charAllowed,setPassword])
  const copyPassToClipboard=useCallback(()=>{
      passwordRef.current?.select();
      // passwordRef.current?.setSelectionRange(0,10); //for selection of numbers

    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(()=>{generatePassword()},[length,numberAllowed,charAllowed,generatePassword])
  return (
    <>
     <h1 className=' text-4xl text-center text-white font-bold'>Password Generator</h1>
     <div className='bg-slate-700  my-5 rounded-md w-auto max-w-md mx-auto h-auto text-center  shadow-md shadow-yellow-500'>
<div className='flex p-2  '>
  <input className='w-full flex rounded-l' readOnly type="text" ref={passwordRef} value={password} placeholder='Password' />
  <button className='bg-blue-500 p-1 rounded-r ' onClick={copyPassToClipboard}>Copy</button>
</div>
<div className='flex  w-full text-orange-400 gap-1 pl-2'>
<input type="range"  min={6} max={100 } value={length} onChange={(e)=>{setLength(e.target.value)}}/>
<label htmlFor="">Length:{length}</label>
<input type="checkbox" defaultChecked={numberAllowed}
onChange={()=>{
  setNumberAllowed((prev)=>!prev);
}}
/>
<label htmlFor="">Numbers</label>
<input type="checkbox" defaultChecked={numberAllowed}
onChange={()=>{
  setNumberAllowed((prev)=>!prev);
}}
/>
<label htmlFor="">Characters</label>

</div>
     </div>
    </>
  )
}

export default App
