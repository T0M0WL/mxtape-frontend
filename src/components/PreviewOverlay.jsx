import React from 'react';

const PreviewOverlay = ({
  showPreview,
  setShowPreview,
  playlistName,
  creatorName,
  dateCreated,
  tracklist,
  link
}) => {
  if (!showPreview) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#e8e4d9] flex flex-col items-center justify-center p-4">
      <div className="grain-overlay pointer-events-none"></div>
      <button
        className="absolute top-6 right-6 z-[110] font-bold uppercase border-2 border-black px-4 py-2 hover:bg-black hover:text-white"
        onClick={() => setShowPreview(false)}
      >
        CLOSE
      </button>

      <h3 className="mb-4 font-marker text-xl z-10 text-center">Layout Preview Mode</h3>

      {/* Simulated 9:16 Portrait Canvas */}
      <div className="w-full max-w-[350px] relative mt-4 shadow-[10px_10px_0_0_rgba(0,0,0,1)]">
        {/* Force Aspect Ratio Wrapper */}
        <div className="w-full relative" style={{ paddingBottom: '177.77%' /* 16:9 ratio */ }}>
          <div className="absolute inset-0 bg-black flex flex-col p-2">
            <div className="bg-[#e8e4d9] border-2 border-black w-full h-full flex flex-col p-4 overflow-hidden relative">

              {/* Top Section */}
              <div className="w-full mb-3 pt-1">
                <h4 className="font-space-mono font-bold text-xl leading-none uppercase truncate text-black mb-1 border-b-[2px] border-black pb-1">{playlistName || 'MY PLAYLIST'}</h4>
                <div className="flex justify-between items-center text-[8px] font-space-mono text-gray-600 uppercase mb-1">
                  <span>{creatorName || 'CREATOR'}</span>
                  <span>{dateCreated || new Date().toLocaleDateString('en-GB')}</span>
                </div>
              </div>

              {/* Middle Section (Tracks) */}
              <div className="flex-1 w-full overflow-hidden mt-2 flex flex-col">
                {(tracklist ? tracklist.split('\n') : [
                  '01. Track One - Artist',
                  '02. Track Two - Artist',
                  '03. Track Three - Artist',
                  '04. Track Four - Artist',
                  '05. Track Five - Artist'
                ]).map((line, i) => (
                  <div key={i} className="w-full text-[8.5px] leading-[1.3] font-space-mono text-gray-800 uppercase truncate">
                    {line}
                  </div>
                ))}
              </div>

              {/* Bottom Right QR (Absolute to the inner box) */}
              {link && (
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-transparent flex flex-col items-center justify-end">
                  <div className="w-full aspect-square bg-black border-2 border-white flex items-center justify-center mb-0.5">
                    <span className="text-[5px] text-white">QR</span>
                  </div>
                  <span className="text-[4px] text-black uppercase text-center font-bold px-1 whitespace-nowrap">SCAN TO LISTEN</span>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewOverlay;
