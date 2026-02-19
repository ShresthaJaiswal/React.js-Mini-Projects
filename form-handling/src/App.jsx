import React from 'react'

// const App = () => {

//   // Since forms have a default behavioour of reloading page as soon as form is submitted
//   const submitHandler = (e) => {
//     e.preventDefault()
//     console.log('FormSubmitted');
//   }

//   return (
//     <div>
//       <form onSubmit={(e) => {
//           submitHandler(e)
//         }}>
//         <input type="text" placeholder='Enter your name'/>
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }



// TWO-WAY BINDING TO USE REACT AS A MIDDLEMAN BETWEEN DEVELOPER AND WEBSITE

const App = () => {

  const [title, setTitle] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Form Submitted by', title);

    setTitle('') // Value gets reset with each submission
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input 
        type="text" 
        placeholder='Enter your name' 
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
