import React, { useState } from 'react';
import BlackFrame from '../assets/mockup/Black_Frame_Raw_MU.jpg';
import WhiteFrame from '../assets/mockup/White_Frame_Raw_MU.jpg';

const FrameChoice = ({
  frameColor,
  setFrameColor,
  handleCheckout,
  checkoutLoading,
  setCurrentStep,
  BlkBuyButt,
  WhtBuyButt,
  BuyWallArtButt,
  BackDldsButt,
  data
}) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [loadingButtonId, setLoadingButtonId] = useState(null);
  const physicalPriceId = import.meta.env.VITE_STRIPE_PRICE_ID_PHYSICAL;
  const digitalPriceId = import.meta.env.VITE_STRIPE_PRICE_ID_DIGITAL;
  const pricePhysical = import.meta.env.VITE_PRICE_TEXT_PHYSICAL || '£45';
  const priceDigital = import.meta.env.VITE_PRICE_TEXT_DIGITAL || '£12';

  const btnTextClass = "relative font-space-mono font-bold uppercase transition-colors duration-200 z-10";
  const btnStyle = { fontSize: '11px', letterSpacing: '0.15em' };

  const onCheckoutClick = async (isPhysical = true, color = 'black', buttonId) => {
    setLoadingButtonId(buttonId);
    if (isPhysical) {
      setFrameColor(color);
      await handleCheckout(physicalPriceId, true);
    } else {
      await handleCheckout(digitalPriceId, false);
    }
  };

  // Reset loadingButtonId if checkoutLoading becomes false
  React.useEffect(() => {
    if (!checkoutLoading) {
      setLoadingButtonId(null);
    }
  }, [checkoutLoading]);

  return (
    <div className="flex flex-col items-center w-full mt-0">
      {/* Dynamic Frame Preview */}
      <div 
        onClick={() => setIsLightboxOpen(true)}
        className="relative w-[338px] h-[338px] z-[50] group bg-[#e8e4d9] border border-[#666666] cursor-zoom-in overflow-hidden"
      >
        {/* Mockup Background */}
        <img 
          src={frameColor === 'black' ? BlackFrame : WhiteFrame} 
          className="absolute inset-0 w-full h-full object-cover rounded-sm transition-opacity duration-300" 
          alt="Frame Mockup"
        />
        
        {/* Superimposed Artwork */}
        <div 
          className="absolute overflow-hidden"
          style={{
            width: '67.54%',
            height: '67.54%',
            left: '16.17%',
            top: '15.89%'
          }}
        >
          {data?.images?.canvas && (
            <img 
              src={`data:image/jpeg;base64,${data.images.canvas}`} 
              className="w-full h-full object-cover" 
              alt="Your Artwork" 
            />
          )}
        </div>

        {/* Color Swatches (Centered) - Lowered by another 3px */}
        <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 flex gap-[16px] z-20">
          <button 
            onClick={(e) => { e.stopPropagation(); setFrameColor('black'); }}
            className={`w-[24px] h-[24px] rounded-full border border-white/20 bg-black cursor-pointer transition-all duration-300 hover:scale-125 ${frameColor === 'black' ? 'ring-2 ring-white ring-offset-1 ring-offset-[#e8e4d9]' : 'opacity-60'}`}
            title="Preview Black Frame"
          />
          <button 
            onClick={(e) => { e.stopPropagation(); setFrameColor('white'); }}
            className={`w-[24px] h-[24px] rounded-full border border-black/10 bg-white cursor-pointer transition-all duration-300 hover:scale-125 ${frameColor === 'white' ? 'ring-2 ring-black ring-offset-1 ring-offset-[#e8e4d9]' : 'opacity-60'}`}
            title="Preview White Frame"
          />
        </div>
      </div>

      {/* Description Label */}
      <div className="font-space-mono font-bold text-[#666666] text-center mt-[20px] flex flex-col leading-tight" style={{ fontSize: '10px' }}>
        <span>BLACK OR WHITE FRAME OPTION.</span>
        <span>ENHANCED MATTE PRINT, 10 X 10".</span>
      </div>

      {/* Checkout Buttons (Row) */}
      <div className="flex gap-[10px] justify-center mt-[20px] w-full">
        {/* BUY BLACK FRAME */}
        <button
          onClick={() => onCheckoutClick(true, 'black', 'black-physical')}
          disabled={checkoutLoading}
          className="relative w-[164px] h-[41px] flex items-center justify-center group disabled:opacity-50"
          style={btnStyle}
        >
          <img src={BlkBuyButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
          <span className={`${btnTextClass} text-[#e0dbd5] group-hover:text-white`}>
            {loadingButtonId === 'black-physical' ? 'PROCESSING' : `BLACK  ${pricePhysical}`}
          </span>
        </button>

        {/* BUY WHITE FRAME */}
        <button
          onClick={() => onCheckoutClick(true, 'white', 'white-physical')}
          disabled={checkoutLoading}
          className="relative w-[164px] h-[41px] flex items-center justify-center group disabled:opacity-50"
          style={btnStyle}
        >
          <img src={WhtBuyButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
          <span className={`${btnTextClass} text-[#3a3a3a] group-hover:text-black`}>
            {loadingButtonId === 'white-physical' ? 'PROCESSING' : `WHITE  ${pricePhysical}`}
          </span>
        </button>
      </div>

      {/* HI-RES DIGITAL Button (Below the row) */}
      <button
        onClick={() => onCheckoutClick(false, 'black', 'digital-only')}
        disabled={checkoutLoading}
        className="mt-[15px] relative w-[338px] h-[41px] flex items-center justify-center transition-all duration-200 group disabled:opacity-50"
        style={btnStyle}
      >
        <img src={BuyWallArtButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
        <span className={`${btnTextClass} text-[#e0dbd5] group-hover:text-white`}>
          {loadingButtonId === 'digital-only' ? 'PROCESSING' : `HI-RES DIGITAL DOWNLOAD - ${priceDigital}`}
        </span>
      </button>

      {/* Navigation Buttons */}
      <div className="flex justify-center mt-[25px] w-full mb-[20px]">
        <button
          onClick={() => setCurrentStep(5)}
          className="relative w-[338px] h-[41px] flex items-center justify-center group"
          style={btnStyle}
        >
          <img src={BackDldsButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none shrink-0" scale="1" />
          <span className="relative font-space-mono text-[#666666] group-hover:text-black transition-colors duration-200 z-10 uppercase">
            BACK TO FREE DOWNLOADS
          </span>
        </button>
      </div>

      {/* Lightbox Overlay */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-300"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white z-[110] transition-colors"
            onClick={(e) => { e.stopPropagation(); setIsLightboxOpen(false); }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {/* Large Mockup Container */}
          <div 
            className="relative w-full max-w-[1000px] aspect-square bg-[#e8e4d9] border border-[#666666] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background */}
            <img 
              src={frameColor === 'black' ? BlackFrame : WhiteFrame} 
              className="absolute inset-0 w-full h-full object-cover"
              alt="Frame Mockup Large"
            />
            
            {/* Artwork Overlay */}
            <div 
              className="absolute overflow-hidden"
              style={{
                width: '67.54%',
                height: '67.54%',
                left: '16.17%',
                top: '15.89%'
              }}
            >
              {data?.images?.canvas && (
                <img 
                  src={`data:image/jpeg;base64,${data.images.canvas}`} 
                  className="w-full h-full object-cover" 
                  alt="Your Artwork Large" 
                />
              )}
            </div>

            {/* Color Swatches (Centered in Lightbox) */}
            <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex gap-[20px] z-20">
              <button 
                onClick={(e) => { e.stopPropagation(); setFrameColor('black'); }}
                className={`w-[40px] h-[40px] rounded-full border border-white/20 bg-black cursor-pointer transition-all duration-300 hover:scale-110 ${frameColor === 'black' ? 'ring-2 ring-white ring-offset-1 ring-offset-[#e8e4d9]' : 'opacity-60'}`}
                title="Preview Black Frame"
              />
              <button 
                onClick={(e) => { e.stopPropagation(); setFrameColor('white'); }}
                className={`w-[40px] h-[40px] rounded-full border border-black/10 bg-white cursor-pointer transition-all duration-300 hover:scale-110 ${frameColor === 'white' ? 'ring-2 ring-black ring-offset-1 ring-offset-[#e8e4d9]' : 'opacity-60'}`}
                title="Preview White Frame"
              />
            </div>
          </div>
        </div>
      )}
      {/* Processing Order Overlay */}
      {checkoutLoading && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm animate-in fade-in duration-300">
          <p className="font-space-mono text-[12px] text-[#666666] uppercase tracking-[0.2em] mb-[15px] pulsing-text">
            PROCESSING
          </p>
          <div className="diagonal-progress-bar"></div>
        </div>
      )}
    </div>
  );
};

export default FrameChoice;
