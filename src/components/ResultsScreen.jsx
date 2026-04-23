import React from 'react';

const ResultsScreen = ({
  loading,
  data,
  playlistName,
  setCurrentStep,
  resetFlow,
  downloadImage,
  error,
  DLLozButt,
  BuyWallArtButt,
  CreateNewButt,
  handleCheckout,
  checkoutLoading
}) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center mt-0">
        <div className="diagonal-progress-bar mb-[15px]"></div>
        <p className="font-space-mono text-[#f26493] tracking-widest uppercase text-center animate-pulse" style={{ fontSize: '10px' }}>
          GENERATING ARTWORK
        </p>
      </div>
    );
  }

  if (data?.images) {
    const digitalPriceId = import.meta.env.VITE_STRIPE_PRICE_ID_DIGITAL;

    return (
      <div className="flex flex-col items-center w-full">
        {/* The Two Images Container */}
        <div className="flex gap-[10px] w-full justify-center mt-0">
          {/* Front Cover */}
          <div className="relative z-[50]" style={{ width: '190px' }}>
            <img
              src={`data:image/jpeg;base64,${data.images.front}`}
              alt="Front Cover"
              className="w-full h-auto block"
            />
            <button
              onClick={() => downloadImage(data.images.front, `${playlistName.replace(/\s+/g, '_')}_front.jpg`)}
              className="absolute bottom-[10px] left-1/2 -translate-x-1/2 w-[126px] h-[25px] flex items-center justify-center font-space-mono font-bold uppercase transition-all duration-200 group"
              style={{ fontSize: '10px', lineHeight: '1.5', letterSpacing: '0.15em' }}
            >
              <img src={DLLozButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
              <span className="relative text-[#e0dbd5] group-hover:text-white transition-colors duration-200">
                FREE DOWNLOAD
              </span>
            </button>
          </div>

          {/* Back Cover */}
          <div className="relative z-[50]" style={{ width: '190px' }}>
            <img
              src={`data:image/jpeg;base64,${data.images.back}`}
              alt="Back Cover"
              className="w-full h-auto block"
            />
            <button
              onClick={() => downloadImage(data.images.back, `${playlistName.replace(/\s+/g, '_')}_back.jpg`)}
              className="absolute bottom-[10px] left-1/2 -translate-x-1/2 w-[126px] h-[25px] flex items-center justify-center font-space-mono font-bold uppercase transition-all duration-200 group"
              style={{ fontSize: '10px', lineHeight: '1.5', letterSpacing: '0.15em' }}
            >
              <img src={DLLozButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
              <span className="relative text-[#e0dbd5] group-hover:text-white transition-colors duration-200">
                FREE DOWNLOAD
              </span>
            </button>
          </div>
        </div>

        {/* 1st Descriptive Text (15px below images) */}
        <p className="font-space-mono text-center mt-[15px] max-w-[340px]" style={{ fontSize: '10px', color: '#7c7c7c', lineHeight: '1.4' }}>
          YOUR MXTAPE AS A 10X10” FRAMED GALLERY PIECE.
        </p>

        {/* 1st Button: BUY FRAMED VERSION (10px below text) */}
        <button
          onClick={() => setCurrentStep(6)}
          className="mt-[10px] relative w-[325px] h-[40px] flex items-center justify-center font-space-mono font-bold uppercase transition-all duration-200 group"
          style={{ fontSize: '11px', letterSpacing: '0.15em' }}
        >
          <img src={BuyWallArtButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
          <span className="relative text-[#e0dbd5] group-hover:text-white transition-colors duration-200 px-4 text-center whitespace-nowrap">
            BUY MXTAPE FRAMED WALL ART - £45
          </span>
        </button>

        {/* 2nd Descriptive Text (15px below 1st button) */}
        <p className="font-space-mono text-center mt-[15px] max-w-[340px]" style={{ fontSize: '10px', color: '#7c7c7c', lineHeight: '1.4' }}>
          DOWNLOAD THE HIGH-RES FILE AND PRINT IT YOURSELF.
        </p>

        {/* 2nd Button: HI-RES DIGITAL DOWNLOAD (15px below 2nd text) */}
        <button
          onClick={() => handleCheckout(digitalPriceId, false)}
          disabled={checkoutLoading}
          className="mt-[15px] relative w-[325px] h-[40px] flex items-center justify-center font-space-mono font-bold uppercase transition-all duration-200 group disabled:opacity-50"
          style={{ fontSize: '11px', letterSpacing: '0.15em' }}
        >
          <img src={BuyWallArtButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
          <span className="relative text-[#e0dbd5] group-hover:text-white transition-colors duration-200 whitespace-nowrap">
            {checkoutLoading ? 'PREPARING...' : 'HI-RES DIGITAL DOWNLOAD - £12'}
          </span>
        </button>

        {/* 3rd Button: CREATE NEW (20px below 2nd button) */}
        <button
          onClick={resetFlow}
          className="mt-[20px] mb-8 relative w-[115.89px] h-[40.9px] flex items-center justify-center font-space-mono font-bold uppercase transition-all duration-200 group"
          style={{ fontSize: '11px', letterSpacing: '0.15em' }}
        >
          <img src={CreateNewButt} alt="" className="absolute inset-0 w-full h-full pointer-events-none" />
          <span className="relative text-[#e0dbd5] group-hover:text-white transition-colors duration-200">
            CREATE NEW
          </span>
        </button>
      </div>
    );
  }

  return (
    <p className="font-space-mono text-[#e5006c] tracking-widest uppercase text-center mt-10" style={{ fontSize: '10px' }}>
      {error || 'ERROR GENERATING ARTWORK'}
    </p>
  );
};

export default ResultsScreen;
