import React, {useState} from 'react'

const App = () => {

  // instead of var num = 18;
  // num is READ_ONLY
  // setNum is WRITE_ONLY
  const [num, setNum] = useState({user:'Shrestha', age:20})

  // function changeNum(){
  //   setNum(num+1); // works asynchronously, which means console would still show the previous num instead of modified one
  // }

  // const btnClicked = ()=>{
  //   // everything is referential in JavaScript
  //   const newNum = {...num};
  //   newNum.user = 'Aman';
  //   setNum(newNum);
  // }

  const btnClicked = () => {
    setNum(prev=>({...prev, age:30}));

    // setNum(prev=>({prev+1})) instad of setNum(num+1)
    // Since due to Batch Processing for multiple setNum, output won't be as expected
  }

  return (
    // <div>
    //    /* <h1>Value of num is {num}</h1>
    //    <button onClick={changeNum}>Click</button> */
    // </div>

    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App
