import React from 'react'
import Card from "./components/Card"

function App() {
  return (
    <div>
      <div className='card'>
        <h1>Abhilash Maurya</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit...
        </p>
      </div>

      {/* ✅ Correct usage */}
      <Card />   {/*{Card()}*/}
    </div>
  )
}

export default App