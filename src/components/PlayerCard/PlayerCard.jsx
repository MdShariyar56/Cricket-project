import React, { useState } from 'react';
import iconImg from '../../assets/user-1.png';
import flagImg from '../../assets/Vector.png';
import toast from 'react-hot-toast';  

const PlayerCard = ({ player, setAvailableBalance, AvailableBalance ,porchasedPlayers, setPorchasedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);
  
  const handleSelected = (playerData) => {
     const price = parseInt(playerData.price.replace("USD", "").replace(",", "").trim());
    if(AvailableBalance<price){
       //alert("Not enough coins!")
        toast.error("Not enough coins!", {
            style: {
            background: "#facc15",   // yellow background
            color: "red",           // black text
            fontWeight: "bold",
            },
        }); // ✅ error toast
         return;
    }
     if (porchasedPlayers.length === 6) {
        toast("6 Players Already Selected", {
            icon: "⚠️",                // warning icon
            style: {
            background: "#facc15",   // yellow background
            color: "#000",           // black text
            fontWeight: "bold",
            },
        });
        return;
}

    setIsSelected(true);
   
    setAvailableBalance(AvailableBalance - price);
    setPorchasedPlayers([... porchasedPlayers,playerData])
   
  };

  return (
    <div>
      <div className="card bg-base-100 shadow-sm p-4">
        <figure>
          <img
            src={player.player_image}
            alt={player.player_name}
            className="w-full h-[300px] object-cover"
          />
        </figure>

        <div className="mt-4">
          <div className="flex">
            <img src={iconImg} alt="" />
            <h2 className="card-title ml-2">{player.player_name}</h2>
          </div>

          <div className="flex justify-between mt-4 border-b border-gray-400 pb-2">
            <div className="flex items-center">
              <img className="w-[20px] h-[20px]" src={flagImg} alt="" />
              <span className="ml-2">{player.player_country}</span>
            </div>
            <div>
              <button className="btn">{player.playing_role}</button>
            </div>
          </div>

          <div className="flex justify-between font-bold">
            <span>Rating</span>
            <span>{player.rating}</span>
          </div>

          <div className="flex justify-between mt-4">
            <span className="font-bold">{player.bating_style}</span>
            <span>{player.bowling_style}</span>
          </div>

          <div className="card-actions mt-4 justify-between items-center">
            <p className="font-bold">{player.price}</p>
            <button
              disabled={isSelected}
              onClick={() => handleSelected(player)}
              className="btn"
            >
              {isSelected ? "Selected" : "Choose player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
