 export default function Hello(){    // export this way but this is not exceptable on many places
  let name='all';
  //function fullname(){
  //  return'all world';
 // }//or define function this way
 let fullname=()=>{return'to all'}
  //return <h3>hello to {name} </h3>   // {} this way we can us javascript directly
  return <h3>hello to {fullname()} </h3>   
}
 //export  function Hello(){    //for multiple exports
 // return <h3>hello</h3>
//}
// export default Hello;