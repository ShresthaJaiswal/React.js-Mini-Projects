import React from 'react'

const App = () => {

  function inputChanging(val){
    console.log(val)
  }

  return (
    <div>
      <div onMouseMove={(elem)=>{
        console.log(elem.clientY);
      }} className='box'></div>
    </div> 
  )
}

export default App
