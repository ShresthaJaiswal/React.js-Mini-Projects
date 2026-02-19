import React, { useState } from 'react'

const App = () => {

  // for 2 way binding
  const[title, setTitle] = useState('')
  const[details, setDetails] = useState('')
  // to store all title and details in form of array object
  const[task, setTask] = useState([])
  
  const submitHandler=(e)=>{
    e.preventDefault();
    
    // we'll map all task here
    const copyTask =[...task]; // to persist prev tasks

    copyTask.push({title, details});
    setTask(copyTask);
    console.log(copyTask);

    // cleaner syntax:
    // setTask(prev => [...prev, { title, details }]);

    setTitle('');
    setDetails('');
  }

  const deleteNote = (idx) =>{
    const copyTask =[...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
    console.log('Note Deleted');
  }

  return (
    <div className='h-screen lg:flex bg-yellow-100 text-gray-950'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} 
      className='flex gap-4 lg:w-1/2 items-start flex-col p-10'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 py-2 w-full border-2 outline-none rounded font-medium'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />

        <textarea 
        type='text' 
        className='px-5 py-2 w-full h-32 border-2 outline-none rounded font-medium'
        placeholder='Write details'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value);
        }}
        />

        <button className='bg-blue-950 text-white px-5 py-2 w-full outline-none rounded font-medium active:bg-green-600 active:scale-95'>Add Note</button>

      </form>

      <div className='lg:w-1/2 p-10 border-l-2'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 overflow-auto'>
          {task.map(function(elem, idx){
            return <div key={idx} className="flex flex-col justify-between item-start relative h-52 w-40 rounded-xl text-black pt-9 pb-5 px-4 py-8 drop-shadow-xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-4 text-sm leading-tight font-medium text-gray-700'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                  deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-600 text-white py-1 text-xs rounded-2xl font-bold'>Delete</button>
            </div>;
          })}
        </div>
      </div>
    </div>
  )
}

export default App
