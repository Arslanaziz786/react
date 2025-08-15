import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Card from './componenets/card'
import Props from './componenets/Props'

function App() {
//  let[counter,setcounter]=useState(0);
 
//  let addvalue=(prevCounter)=>{

// counter=counter+1
// // setcounter(prevCounter => {
// //   if (prevCounter <= 20) {
// //     return "Not go to below 0"; // Prevent going below 0
// //   } else {
// //     return prevCounter - 1;
// //   }
// // });
// setcounter(counter)
// if(counter===20){
//   setcounter("Not goes upto 20")
// }
//  }
//  let removevalue=(prevCounter)=>{
// console.log("clicked",counter);
// counter=counter-1
// setcounter(counter)
//



// setcounter(prevCounter => {
//   if (prevCounter <= 0) {
//     return "Not go to below 0"; // Prevent going below 0
//   } else {
//     return prevCounter - 1;
//   }
// });
// if(counter===-1){
//   setcounter("not go to below to 0")
// }}




//props


  return (
    <>
    {/* <div className='text-center p-48  font-extrabold text-3xl text-white'>
    <h1 >Counter Value:{counter}</h1>
    <div className=' space-x-8 mt-5 '>
    <button onClick={addvalue} className='bg-blue-700 p-3 px-7 rounded-lg '>Add Value</button>
    <button onClick={removevalue} className='bg-blue-700 p-3 px-7 rounded-lg'>Remove Value</button>
    </div>
   
    </div> */}




    {/* props */}
    <div className="text-center m-10">
      <h1 className="text-3xl font-bold text-white mb-6">Responsive Card Example</h1>
      <Card name="Sarah Dayan" quali="Frontend Developer" p="This is additional info about Sarah." />
      <Card name="John Doe" quali="Backend Engineer" />
      <Props name="Ali" age="20"/>
      <Props name="Ahamd" age="30"/>
    </div>
  );
 

    </>
  )
}

export default App
