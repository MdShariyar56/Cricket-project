import React from 'react';
import navImg from '../../assets/logo.png';
import dollerImg from '../../assets/dollar-1.png';

const Navbar = ({AvailableBalance}) => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-2">
      <div className="flex justify-between items-center">
        <div>
          <img className='w-[60px] h-[60px]' src={navImg} alt="Logo" />
        </div>

        <div className="flex items-center space-x-2">
          <span>{AvailableBalance}</span>
          <span>Coin</span>
          <img src={dollerImg} alt="Dollar" className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
