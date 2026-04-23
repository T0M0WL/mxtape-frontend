import React from 'react';

const ImageUpload = ({
  handleUpload,
  isOcrProcessing,
  ocrStatusMsg,
  ocrComplete,
  handleBack,
  handleNext,
  bgRoundMask,
  lBlueHorizPatt,
  bgRoundOuterOff,
  bgRoundOuterOn,
  bgRoundInnerPnk,
  shrtButtOuterMsk,
  shrtButtMiddOff,
  shrtButtMiddOn,
  shortButtInnerPink
}) => {
  return (
    <div className="relative flex flex-col items-center" style={{ width: '320px' }}>
      {/* Header Text */}
      <p
        className="font-space-mono text-center uppercase tracking-widest px-2"
        style={{ fontSize: '10px', color: '#666666', lineHeight: '1.4', width: '320px' }}
      >
        UPLOAD UP TO 3 SCREENSHOTS.<br />
        OUR AI WILL EXTRACT UP TO 30 TRACKS
      </p>

      {/* Big Round Button - Lowered by 15px (mt-4 is 16px, so mt-[31px]) */}
      <div className="relative mt-[31px]">
        <button
          onClick={() => document.getElementById('screenshot-upload-input').click()}
          className="big-round-button-container group"
          disabled={isOcrProcessing}
        >
          {/* Layer 1: Masked Pattern */}
          <div
            className="big-round-button-mask-layer"
            style={{
              maskImage: `url("${bgRoundMask}")`,
              WebkitMaskImage: `url("${bgRoundMask}")`,
              maskSize: '231.5px 231.5px',
              WebkitMaskSize: '231.5px 231.5px',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
            }}
          >
            <div
              className={`big-round-button-pattern ${isOcrProcessing ? 'animate-ocr-fast' : ''}`}
              style={{ backgroundImage: `url("${lBlueHorizPatt}")` }}
            />
          </div>

          {/* Layer 2: Outer Circle — Off/On swap */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img
              src={bgRoundOuterOff}
              alt=""
              style={{ width: '186.29px', height: '186.29px' }}
              className="big-round-button-outer big-round-button-outer-base"
            />
            <img
              src={bgRoundOuterOn}
              alt=""
              style={{ width: '186.29px', height: '186.29px' }}
              className="big-round-button-outer big-round-button-outer-over"
            />
          </div>

          {/* Layer 3: Pink Circle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img
              src={bgRoundInnerPnk}
              alt=""
              style={{ width: '171.9px', height: '171.9px' }}
              className="block z-0"
            />
          </div>

           {/* Layer 4: Text */}
          <div className="big-round-button-text-container">
            {isOcrProcessing ? (
              <span
                className={`font-space-mono italic uppercase tracking-[0.1em] text-[#e0dbd5] transition-colors duration-200 group-hover:text-white ${isOcrProcessing ? 'animate-ocr-text-pulse' : ''}`}
                style={{ fontSize: '13px', lineHeight: '1.2' }}
              >
                {ocrStatusMsg.includes('SCANNING') ? (
                  <>
                    SCANNING<br />
                    {ocrStatusMsg.replace('SCANNING ', '')}
                  </>
                ) : ocrStatusMsg}
              </span>
            ) : ocrComplete ? (
              <span
                className="font-space-mono italic uppercase tracking-[0.1em] text-[#e0dbd5] transition-colors duration-200 group-hover:text-white"
                style={{ fontSize: '20px', lineHeight: '1.2' }}
              >
                DONE!
              </span>
            ) : (
              <div className="relative flex flex-col items-center justify-center w-full h-full">
                <span
                  className="font-space-mono italic uppercase tracking-[0.1em] text-[#e0dbd5] transition-colors duration-200 group-hover:text-white"
                  style={{ fontSize: '18px', lineHeight: '1.1' }}
                >
                  UPLOAD<br />SCREENSHOTS
                </span>
              </div>
            )}
          </div>
        </button>

        {/* Hidden File Input */}
        <input
          id="screenshot-upload-input"
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {/* NEXT + BACK Buttons - Shifted up by 50px (was 30+30 spacing, now 20+0) */}
      <div style={{ marginTop: '20px' }} />
      <div className="flex flex-row items-center justify-center gap-[15px]">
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
        <button onClick={handleNext} className="short-button-container group" disabled={isOcrProcessing}>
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

export default ImageUpload;
