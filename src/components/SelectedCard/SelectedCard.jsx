import React from 'react';

const SelectedCard = ({player,removePlayer}) => {
    const handleRemove = () =>{
        removePlayer(player)
    }
    return (
       <div className='border-2 border-gray-300 p-3 rounded-xl flex justify-between items-center mt-4'>
                <div className='flex items-center'>
                        <img src={player.player_image} className='h-[50px] w-[50px] rounded-xl' alt="" />
                        <div className='ml-2'>
                            <h1>{player.player_name}</h1>
                            <p>{player.playing_role}</p>
                        </div>
                </div>

                 <div onClick={handleRemove}>

                  <img src="https://i.ibb.co.com/pjWMFfNn/Vector-1.png" alt="" />

                </div>
           </div>
    );
};

export default SelectedCard;