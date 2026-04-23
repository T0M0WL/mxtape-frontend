import React, { useState } from 'react';

const LinkSetup = ({
  link,
  setLink,
  focusedField,
  setFocusedField,
  handleBack,
  handleNext,
  linQRAddMask,
  lBlueHorizPatt,
  inputFieldV2,
  inputFieldActive,
  shrtButtOuterMsk,
  shrtButtMiddOff,
  shrtButtMiddOn,
  shortButtInnerPink
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showPrivacyWarning, setShowPrivacyWarning] = useState(false);
  const [hasSeenPrivacyWarning, setHasSeenPrivacyWarning] = useState(false);

  return (
    <div className="relative flex flex-col items-center" style={{ width: '320px' }}>
      
      {/* Privacy Warning Modal (Triggered by input focus) */}
      {showPrivacyWarning && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/20 backdrop-blur-[2px]">
          <div 
            className="bg-white p-6 shadow-2xl border border-gray-100 w-full max-w-[340px] text-center font-space-mono animate-in fade-in zoom-in duration-200"
            style={{ borderRadius: '25px' }}
            onClick={(e) => e.stopPropagation()}
          >
            
            <p 
              className="text-[12px] text-[#666666] px-2 tracking-tight uppercase"
              style={{ lineHeight: '1.2', marginBottom: '24px' }}
            >
              PRIVATE PLAYLISTS WILL ONLY WORK FOR YOU. SET TO PUBLIC FOR OTHERS TO VIEW.
            </p>

            <button
              onClick={() => setShowPrivacyWarning(false)}
              className="w-full py-3 bg-[#f26493] text-white text-[12px] font-bold tracking-[0.2em] rounded-full hover:bg-[#e5006c] transition-colors"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}

      {/* 1. New Descriptive Text (Moved to top) with 30px Gap */}
      <div className="text-center px-4" style={{ marginBottom: '30px', width: '320px' }}>
        <p
          className="font-space-mono uppercase tracking-tight"
          style={{ fontSize: '13px', color: '#f26493', lineHeight: '1.2' }}
        >
          PASTE PLAYLIST LINK TO ADD<br />
          A QR CODE TO YOUR ARTWORK
        </p>
      </div>

      {/* 2. New Masked Logic Area */}
      <div className="relative w-[319.96px] h-[133.19px]">
        {/* Layer 1: Masked Pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            maskImage: `url("${linQRAddMask}")`,
            WebkitMaskImage: `url("${linQRAddMask}")`,
            maskSize: '100% 100%',
            WebkitMaskSize: '100% 100%',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            zIndex: 0
          }}
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("${lBlueHorizPatt}")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '100px 100px',
              animation: 'next-patt-scroll 13.2s linear infinite'
            }}
          />
        </div>

        {/* Layer 2: Centered Input Field */}
        <div
          className="absolute inset-0 flex items-center justify-center z-10"
        >
          <div className="relative w-[252px]">
            <img
              src={focusedField === 'link' ? inputFieldActive : inputFieldV2}
              alt="Input Area"
              className="w-full h-auto block"
            />
            <input
              type="url"
              className="absolute inset-0 w-full h-full bg-transparent focus:outline-none font-space-mono italic tracking-widest text-[#f26493] placeholder-[#f26493] placeholder:uppercase"
              style={{
                fontSize: '13px',
                paddingLeft: '15px',
                paddingRight: '15px',
                textAlign: 'center'
              }}
              placeholder="PASTE PLAYLIST LINK"
              value={link}
              onFocus={() => {
                setFocusedField('link');
                if (!hasSeenPrivacyWarning) {
                  setShowPrivacyWarning(true);
                  setHasSeenPrivacyWarning(true);
                }
              }}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setLink(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 3. New Tooltip Area */}
      <div className="relative mt-4 flex flex-col items-center">
        <button 
          onClick={() => setShowTooltip(!showTooltip)}
          className="font-space-mono text-[10px] uppercase tracking-widest text-[#666666] underline cursor-pointer"
        >
          WHERE TO FIND MY LINK?
        </button>

        {showTooltip && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/20 backdrop-blur-[2px]">
            <div 
              className="bg-white p-6 shadow-2xl border border-gray-100 w-full max-w-[340px] text-[11px] text-[#666666] font-space-mono leading-relaxed animate-in fade-in zoom-in duration-200"
              style={{ borderRadius: '25px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-3">
                <span className="font-bold text-[#333] tracking-wider">HOW TO GET YOUR LINK</span>
                <button 
                  onClick={() => setShowTooltip(false)}
                  className="text-2xl leading-none text-gray-400 hover:text-black transition-colors -mt-1 ml-4 p-1"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="font-bold border-b border-gray-50 mb-2 text-[#444] text-[12px]">SPOTIFY:</p>
                  <ul className="space-y-1.5">
                    <li>• OPEN THE PLAYLIST IN SPOTIFY.</li>
                    <li>• CLICK THE THREE DOTS (...) NEXT TO THE PLAY BUTTON.</li>
                    <li>• GO TO SHARE &gt; COPY LINK TO PLAYLIST.</li>
                    <li className="italic text-[#f26493] mt-2 block pt-1 border-t border-gray-50/50">
                      NOTE: PRIVATE PLAYLISTS ARE ONLY VISIBLE TO YOU. SET TO PUBLIC FOR OTHERS TO VIEW!
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold border-b border-gray-50 mb-2 text-[#444] text-[12px]">APPLE MUSIC:</p>
                  <ul className="space-y-1.5">
                    <li>• OPEN THE PLAYLIST IN APPLE MUSIC.</li>
                    <li>• TAP/CLICK THE THREE DOTS (...) OR THE SHARE ICON.</li>
                    <li>• SELECT COPY LINK.</li>
                    <li className="italic text-[#f26493] mt-2 block pt-1 border-t border-gray-50/50">
                      NOTE: "MADE FOR YOU" OR PRIVATE PLAYLISTS CANNOT BE SHARED UNTIL YOU TAP "SHOW ON MY PROFILE."
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* NEXT + BACK Buttons */}
      <div className="flex flex-row items-center justify-center" style={{ marginTop: '20px', gap: '15px' }}>

        {/* BACK button */}
        <button onClick={handleBack} className="short-button-container group">
          <div
            className="short-button-mask-layer"
            style={{
              maskImage: `url("${shrtButtOuterMsk}")`,
              WebkitMaskImage: `url("${shrtButtOuterMsk}")`,
              maskSize: '146.01px 72.99px',
              WebkitMaskSize: '146.01px 72.99px',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
            }}
          >
            <div
              className="short-button-pattern"
              style={{ backgroundImage: `url("${lBlueHorizPatt}")` }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img src={shrtButtMiddOff} alt="" style={{ width: '123.95px', height: '55.73px' }} className="short-button-outer short-button-outer-base" />
            <img src={shrtButtMiddOn} alt="" style={{ width: '123.95px', height: '55.73px' }} className="short-button-outer short-button-outer-over" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img src={shortButtInnerPink} alt="" style={{ width: '105.27px', height: '40.9px' }} className="block z-0" />
          </div>
          <span className="short-button-text font-space-mono italic uppercase tracking-[0.1em] text-[18px] text-[#e0dbd5]" style={{ lineHeight: '0' }}>
            BACK
          </span>
        </button>

        {/* NEXT button */}
        <button onClick={handleNext} className="short-button-container group">
          <div
            className="short-button-mask-layer"
            style={{
              maskImage: `url("${shrtButtOuterMsk}")`,
              WebkitMaskImage: `url("${shrtButtOuterMsk}")`,
              maskSize: '146.01px 72.99px',
              WebkitMaskSize: '146.01px 72.99px',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
            }}
          >
            <div
              className="short-button-pattern"
              style={{ backgroundImage: `url("${lBlueHorizPatt}")` }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img src={shrtButtMiddOff} alt="" style={{ width: '123.95px', height: '55.73px' }} className="short-button-outer short-button-outer-base" />
            <img src={shrtButtMiddOn} alt="" style={{ width: '123.95px', height: '55.73px' }} className="short-button-outer short-button-outer-over" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img src={shortButtInnerPink} alt="" style={{ width: '105.27px', height: '40.9px' }} className="block z-0" />
          </div>
          <span className="short-button-text font-space-mono italic uppercase tracking-[0.1em] text-[18px] text-[#e0dbd5]" style={{ lineHeight: '0' }}>
            NEXT
          </span>
        </button>
      </div>
    </div>
  );
};

export default LinkSetup;
