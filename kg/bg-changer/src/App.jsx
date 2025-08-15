import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  let [color, setColor] = useState("olive")

  return (
    <>
      <div className='w-full h-screen duration-200 '
      style={{backgroundColor: color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='flex flex-wrap justify-center gap-8 shadow-lg bg-white px-3 py-2 rounded-3xl'>
<button onClick={()=>setColor("red")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"red"}}>Red</button>
<button onClick={()=>setColor("green")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"green"}}>Green</button>
<button onClick={()=>setColor("blue")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"blue"}}>Blue</button>
<button onClick={()=>setColor("yellow")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"yellow"}}>Yellow</button>
<button onClick={()=>setColor("brown")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"brown"}}>Broun</button>
<button onClick={()=>setColor("black")} className=' text-white outline-none py-1 px-4 rounded-3xl shadow-lg ' style={{backgroundColor:"black"}}>White</button>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
