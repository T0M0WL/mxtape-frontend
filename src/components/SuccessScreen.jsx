import React from 'react';
import MxLogo from '../svg/MxTape_logo_Header.svg';
import CreateNewButt from '../svg-2/Shop/CreateNewButt.svg';

const SuccessScreen = ({
  resetFlow
}) => {
  return (
    <div className="flex flex-col items-center w-full mt-[30px] px-[20px] text-center">
      <h2
        className="font-space-mono tracking-[0.15em] mb-[15px] font-bold uppercase"
        style={{ fontSize: '14px', color: '#e5006c' }}
      >
        PAYMENT SUCCESSFUL!
      </h2>

      <p
        className="font-space-mono tracking-[0.1em] mb-[40px]"
        style={{ fontSize: '11px', color: '#666666', lineHeight: '1.6' }}
      >
        THANK YOU FOR YOUR PURCHASE.<br />
        YOU SHOULD RECEIVE AN EMAIL<br />
        CONFIRMATION SHORTLY.
      </p>

      {/* Restart Button - Pink Pill Shape */}
      <button
        onClick={() => {
          window.history.replaceState({}, '', '/');
          resetFlow();
        }}
        className="w-[238px] h-[55px] flex items-center justify-center font-space-mono text-[11px] font-bold tracking-[0.15em] text-white bg-[#e5006c] rounded-full transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
      >
        CREATE ANOTHER MXTAPE
      </button>
    </div>
  );
};

export default SuccessScreen;
