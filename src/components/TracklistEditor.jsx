import React from 'react';

const TracklistEditor = ({
  tracklist,
  setTracklist,
  handleGenerate,
  handleBack,
  createMidMask,
  lBlueHorizPatt,
  createMidOff,
  createMiddOn,
  creatPinkInner,
  shrtButtOuterMsk,
  shrtButtMiddOff,
  shrtButtMiddOn,
  shortButtInnerPink
}) => {
  return (
    <div className="relative flex flex-col items-center w-[310px]">
      {/* Heading */}
      <p
        className="font-space-mono tracking-widest uppercase text-center w-full"
        style={{ fontSize: '10px', color: '#666666', marginTop: '25px' }}
      >
        CHECK OR EDIT TRACKLIST
      </p>
      {/* Editable tracklist textarea */}
      <textarea
        className="font-space-mono"
        style={{
          marginTop: '20px',
          width: '360px',
          height: '380px',
          fontSize: typeof window !== 'undefined' && window.innerWidth < 768 ? '12px' : '10px',
          color: '#2a2a2a',
          backgroundColor: '#ffffff',
          border: 'none',
          outline: 'none',
          resize: 'none',
          overflowY: 'auto',
          padding: '10px 12px',
          lineHeight: '1.17',
          letterSpacing: '-0.05em',
          textTransform: 'uppercase'
        }}
        value={tracklist}
        onChange={(e) => {
          const val = e.target.value.toUpperCase();
          const lines = val.split('\n');
          const formattedLines = lines.map((line, idx) => {
            const num = String(idx + 1).padStart(2, '0') + '.';
            // If line is empty or doesn't start with correct number, ensure it exists
            if (!line.startsWith(num)) {
              // Strip any leading junk numbers/bullets
              const clean = line.replace(/^\s*\d*[.\-)]?\s*/, '');
              return num + clean;
            }
            return line;
          });
          setTracklist(formattedLines.slice(0, 30).join('\n'));
        }}
        placeholder="01. SONG — ARTIST"
        spellCheck={false}
      />

      {/* CREATE ARTWORK + BACK Buttons */}
      <div className="flex flex-col items-center justify-center w-full" style={{ marginTop: '30px', gap: '10px' }}>
        {/* LARGE CREATE ARTWORK button */}
        {(() => {
          const isTracklistEmpty = !tracklist || tracklist.trim().split('\n').every(line => {
            const clean = line.replace(/^\s*\d*[.\-)]?\s*/, '').trim();
            return clean === '';
          });

          return (
            <button
              onClick={handleGenerate}
              className={`wide-button-container group p-0 outline-none transition-all duration-300 ${isTracklistEmpty ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
              style={{ width: '324.53px', height: '72.99px' }}
              disabled={isTracklistEmpty}
            >
              <div
                className="absolute inset-0 z-0 overflow-hidden"
                style={{
                  maskImage: `url("${createMidMask}")`,
                  WebkitMaskImage: `url("${createMidMask}")`,
                  maskSize: '324.53px 72.99px',
                  WebkitMaskSize: '324.53px 72.99px',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                }}
              >
                <div
                  className="wide-button-pattern"
                  style={{
                    backgroundImage: `url("${lBlueHorizPatt}")`
                  }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                <img src={createMidOff} alt="" style={{ width: '302.54px', height: '55.73px' }} className="transition-opacity duration-300 opacity-100 group-hover:opacity-0" />
                <img src={createMiddOn} alt="" style={{ width: '302.54px', height: '55.73px' }} className="absolute transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <img src={creatPinkInner} alt="" style={{ width: '282.71px', height: '40.9px' }} className="block" />
              </div>
              <span className="absolute inset-0 flex items-center justify-center z-30 font-space-mono italic tracking-[0.1em] text-[18px] text-[#e0dbd5] transition-colors duration-200 group-hover:text-white" style={{ paddingTop: '2px', lineHeight: '0' }}>
                CREATE ARTWORK
              </span>
            </button>
          );
        })()}

        {/* BACK button */}
        <button onClick={handleBack} className="short-button-container group scale-90">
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
      </div>
    </div>
  );
};

export default TracklistEditor;
