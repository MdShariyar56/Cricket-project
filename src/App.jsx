import React, { Suspense } from 'react'
import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'

const fetchPlayer = async () =>{
  const res = await fetch("/playes.json")
  return res.json()

}

  function App() {
    
    const playerPromise = fetchPlayer()

    return (
      <>

  <Navbar></Navbar>
  
 <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>  
    <AvailablePlayers playerPromise={playerPromise}></AvailablePlayers>
    </Suspense>

{/* <SelectedPlayers></SelectedPlayers> */}
 
      </>
    )
  }

  export default App
