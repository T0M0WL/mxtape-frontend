import React from 'react';

const Header = ({
  logoHeaderGP,
  horizLineMask,
  greyHorizPatt
}) => {
  return (
    <header className="w-full z-10 flex flex-col items-center flex-shrink-0 relative" style={{ paddingTop: '33px', paddingBottom: '20px' }}>
      {/* Hamburger Menu (30px wide, 6px high lines, 5px gap) - Anchored to browser window */}
      <div className="fixed top-[33px] right-[33px] flex flex-col gap-[5px] cursor-pointer group hover:opacity-80 transition-opacity z-50" onClick={() => console.log('Menu Clicked')}>
        <div className="w-[30px] h-[6px] bg-[#f26493]"></div>
        <div className="w-[30px] h-[6px] bg-[#f26493]"></div>
        <div className="w-[30px] h-[6px] bg-[#f26493]"></div>
      </div>

      <img src={logoHeaderGP} alt="mxtape.art" style={{ width: '198px', height: 'auto' }} />
      <div
        className="font-space-mono tracking-[0.15em] text-[#7c7c7c] text-center"
        style={{ fontSize: '10px', marginTop: '10px' }}
      >
        PLAYLIST ARTWORK GENERATOR
      </div>
    </header>
  );
};

export default Header;
