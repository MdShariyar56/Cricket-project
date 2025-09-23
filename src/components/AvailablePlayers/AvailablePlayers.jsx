import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

// ✅ এখানে function বানানো হয়েছে
const AvailablePlayers = ({ playerPromise, AvailableBalance, setAvailableBalance }) => {
  const playerData = use(playerPromise);   // function এর ভিতরে আছে
  console.log(playerData);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
      {
        playerData.map(player => (
          <PlayerCard
            key={player.id}
            AvailableBalance={AvailableBalance}
            setAvailableBalance={setAvailableBalance}
            player={player}
          />
        ))
      }
    </div>
  );
};

export default AvailablePlayers;
