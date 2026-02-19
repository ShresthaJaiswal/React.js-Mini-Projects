import axios from 'axios'
import { useState } from 'react'

// API CALLING FROM FRONTEND

const App = () => {

  // to use this fetched data
  const [data, setData] = useState([])

  // axios simplifies the fetch implementation
  const getData = async()=>{
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
    console.log(response.data);
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
        {data.map(function(elem,idx){

          return <h3>Hello, {elem.author} {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App
