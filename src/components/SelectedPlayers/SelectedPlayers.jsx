 import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';
 
 const SelectedPlayers = ({porchasedPlayers,removePlayer}) => {
    console.log(porchasedPlayers)
    return (
        <div className='max-w-[1200px] mx-auto '>
            {
                porchasedPlayers.map(player => <SelectedCard removePlayer={removePlayer} porchasedPlayers={porchasedPlayers} player={player}></SelectedCard>)
            }
          
          
        </div>
    );
 };
 
 export default SelectedPlayers;