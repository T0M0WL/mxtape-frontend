import React from 'react';

const PlaylistDetails = ({
  playlistName,
  setPlaylistName,
  creatorName,
  setCreatorName,
  dateCreated,
  setDateCreated,
  focusedField,
  setFocusedField,
  handleNext,
  inputFieldV2,
  inputFieldActive,
  nextLargeMask,
  lBlueHorizPatt,
  nextLargOuter,
  nextLargOuterOver,
  nextLargePinkInner
}) => {
  const hiddenDateInputRef = React.useRef(null);

  // Manual entry auto-formatter for DD/MM/YY
  const handleDateChange = (e) => {
    let val = e.target.value;
    
    // Only auto-format if we are adding characters
    if (val.length > dateCreated.length) {
      // Auto-add slashes
      if ((val.length === 2 || val.length === 5) && !val.endsWith('/')) {
        val += '/';
      }
    }

    // Limit to 8 characters (DD/MM/YY)
    if (val.length <= 8) {
      setDateCreated(val);
    }
  };

  // Handle selection from native browser date picker
  const handleHiddenDateChange = (e) => {
    const dateVal = e.target.value; // Format: YYYY-MM-DD
    if (dateVal) {
      const [y, m, d] = dateVal.split('-');
      // Convert to DD/MM/YY for the text field
      setDateCreated(`${d}/${m}/${y.slice(-2)}`);
    }
  };

  const triggerPicker = () => {
    if (hiddenDateInputRef.current && 'showPicker' in hiddenDateInputRef.current) {
      try {
        hiddenDateInputRef.current.showPicker();
      } catch (err) {
        console.error('showPicker failed:', err);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center" style={{ width: '320px' }}>
      <div className="flex flex-col gap-4 w-full items-center">
        {/* Playlist Name Input */}
        <div className="relative w-[252px]">
          <img src={focusedField === 'playlist' ? inputFieldActive : inputFieldV2} alt="Input Area" className="w-full h-auto block" />
          <input
            type="text"
            className="absolute inset-0 w-full h-full bg-transparent focus:outline-none font-space-mono italic tracking-widest text-[#f26493] placeholder-[#f26493] placeholder:uppercase z-10"
            style={{
              fontSize: '13px',
              paddingLeft: '15px',
              paddingRight: '15px',
              textAlign: 'center'
            }}
            placeholder="PLAYLIST NAME"
            value={playlistName}
            onFocus={() => setFocusedField('playlist')}
            onBlur={() => setFocusedField(null)}
            onChange={(e) => setPlaylistName(e.target.value)}
          />
        </div>

        {/* Creator Name Input */}
        <div className="relative w-[252px]">
          <img src={focusedField === 'creator' ? inputFieldActive : inputFieldV2} alt="Input Area" className="w-full h-auto block" />
          <input
            type="text"
            className="absolute inset-0 w-full h-full bg-transparent focus:outline-none font-space-mono italic tracking-widest text-[#f26493] placeholder-[#f26493] placeholder:uppercase z-10"
            style={{
              fontSize: '13px',
              paddingLeft: '15px',
              paddingRight: '15px',
              textAlign: 'center'
            }}
            placeholder="CREATOR NAME"
            value={creatorName}
            onFocus={() => setFocusedField('creator')}
            onBlur={() => setFocusedField(null)}
            onChange={(e) => setCreatorName(e.target.value)}
          />
        </div>

        {/* Date Created Input (Manual Text Primary) */}
        <div className="relative w-[252px]">
          <img src={focusedField === 'date' ? inputFieldActive : inputFieldV2} alt="Input Area" className="w-full h-auto block" />
          <input
            type="text"
            className="absolute inset-0 w-full h-full bg-transparent focus:outline-none font-space-mono italic tracking-widest text-[#f26493] placeholder-[#f26493] placeholder:uppercase z-10 cursor-text"
            style={{
              fontSize: '13px',
              paddingLeft: '50px', // Adjusted padding for new icon position
              paddingRight: '50px',
              textAlign: 'center'
            }}
            placeholder="DATE --/--/--"
            value={dateCreated}
            onFocus={() => setFocusedField('date')}
            onBlur={() => setFocusedField(null)}
            onChange={handleDateChange}
          />
          
          {/* Calendar Trigger Icon (Fine-tuned position) */}
          <button 
            type="button"
            onClick={triggerPicker}
            className="absolute right-[27px] top-1/2 -translate-y-1/2 z-20 hover:opacity-70 transition-opacity"
            title="Open Calendar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f26493" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </button>

          {/* Hidden Native Date Input for the Picker */}
          <input 
            ref={hiddenDateInputRef}
            type="date"
            className="absolute opacity-0 pointer-events-none"
            style={{ width: 0, height: 0, top: '50%', right: '20px' }}
            onChange={handleHiddenDateChange}
          />
        </div>
      </div>

      {/* NEXT Button */}
      <div
        className="flex justify-center w-full"
        style={{ marginTop: '30px', zIndex: 20 }}
      >
        <button
          onClick={handleNext}
          disabled={!playlistName.trim() || !creatorName.trim()}
          className="next-button-container group"
        >
          {/* Layer 1: Masked Pattern (Full Size) */}
          <div
            className="next-button-mask-layer"
            style={{
              maskImage: `url("${nextLargeMask}")`,
              WebkitMaskImage: `url("${nextLargeMask}")`,
              maskSize: '206.01px 72.99px',
              WebkitMaskSize: '206.01px 72.99px',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskPosition: 'center'
            }}
          >
            <div
              className="next-button-pattern"
              style={{ backgroundImage: `url("${lBlueHorizPatt}")` }}
            />
          </div>

          {/* Layer 2: Graphic Base (Outer Lozenge - 184x56) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img
              src={nextLargOuter}
              alt=""
              style={{ width: '183.95px', height: '55.73px' }}
              className="next-button-outer next-button-outer-base"
            />
            <img
              src={nextLargOuterOver}
              alt=""
              style={{ width: '183.95px', height: '55.73px' }}
              className="next-button-outer next-button-outer-over"
            />
          </div>

          {/* Layer 3: Pink Inner Lozenge (165x41) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <img
              src={nextLargePinkInner}
              alt=""
              style={{ width: '165.27px', height: '40.9px' }}
              className="block z-0"
            />
          </div>

          {/* Layer 4: Text */}
          <span
            className="next-button-text font-space-mono italic uppercase tracking-[0.1em] text-[18px]"
            style={{ color: '#e0dbd5' }}
          >
            NEXT
          </span>
        </button>
      </div>
    </div>
  );
};

export default PlaylistDetails;
