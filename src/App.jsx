import React, { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'
import { Toaster } from 'react-hot-toast' 

const fetchPlayer = async () =>{
  const res = await fetch("/playes.json")
  return res.json()

}
  const playerPromise = fetchPlayer()
  function App() {
    const [toggle, setToggle] = useState(true)
    const [AvailableBalance,setAvailableBalance] = useState(3000000)
    const [porchasedPlayers, setPorchasedPlayers] = useState([])
    
    const removePlayer = (p) =>{
      const filterredData = porchasedPlayers.filter(ply => ply.player_name!==p.player_name)
      console.log(filterredData)
      setPorchasedPlayers(filterredData)
      setAvailableBalance(AvailableBalance+parseInt(p.price.replace("USD", "").replace(",", "").trim())
    );
    }

    return (
      <>

  <Navbar AvailableBalance={AvailableBalance}></Navbar>
  <div className='flex justify-between items-center max-w-[1200px] mx-auto'>
    <h1 className='font-bold text-2xl'>{toggle===true?"Available Players":`Seleted Player (${porchasedPlayers.length}/6)`}</h1>
    <div className='font-bold'>
      <button onClick={()=>setToggle(true)} className={`btn  rounded-l-2xl border-r-0 py-4 px-3 ${toggle===true?"bg-[#E7FE29]":""}`}>Available</button>
      <button onClick={()=>setToggle(false)} className={`btn rounded-r-2xl border-l-0 py-4 px-3 ${toggle===false?"bg-[#E7FE29]":""}`}>Selected<span>({porchasedPlayers.length})</span></button>
    </div>
  </div>

    {
      toggle === true?<Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>  
    <AvailablePlayers porchasedPlayers={porchasedPlayers} setPorchasedPlayers={setPorchasedPlayers} AvailableBalance={AvailableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayers>
    </Suspense>:<SelectedPlayers removePlayer={removePlayer} porchasedPlayers={porchasedPlayers} ></SelectedPlayers>
    }

 

     {/* ✅ react-hot-toast container */}
      <Toaster position="top-center" reverseOrder={false} />
       
      </>
    )
  }

  export default App
