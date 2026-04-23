import React from 'react';

const ProgressBar = ({
  currentStep,
  progressDot,
  progressDotOff,
  lBlueHorizPatt
}) => {
  return (
    <div className="w-full flex justify-center z-10 relative" style={{ marginTop: '2px', marginBottom: currentStep >= 5 && currentStep < 7 ? '4px' : '30px' }}>
      {currentStep >= 5 ? (
        currentStep === 7 ? (
          null
        ) : null
      ) : (
        <div className="flex flex-row items-center justify-center" style={{ gap: '15px' }}>
          {/* New Streamlined 4-Step Progress Bar */}
          <div className="relative flex items-center justify-center" style={{ width: '132.86px', height: '40.89px' }}>
            {/* Base layer: Outer Pill */}
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundColor: '#ede2d9',
                borderRadius: '20.45px',
                border: '1px solid rgba(0,0,0,0.03)'
              }}
            />

            {/* Masked animated layer */}
            <div
              className="absolute overflow-hidden"
              style={{
                width: '118.68px',
                height: '28.79px',
                borderRadius: '14.39px'
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `url("${lBlueHorizPatt}")`,
                  backgroundSize: '100px 100px',
                  backgroundRepeat: 'repeat',
                  animation: 'lblue-patt-scroll 13.2s linear infinite'
                }}
              />
            </div>

            {/* 4 Equidistant Progress Dots layered on top */}
            <div className="absolute flex justify-between items-center z-50 pointer-events-none" style={{ width: '80px', height: '100%' }}>
              {[1, 2, 3, 4].map((stepNum) => {
                const isActive = stepNum <= currentStep + 1;
                const isCurrent = stepNum === currentStep + 1;
                return (
                  <div key={stepNum} className="relative" style={{ width: '11.37px', height: '11.37px' }}>
                    {/* Background Dot (Off state always visible behind) */}
                    <img
                      src={progressDotOff}
                      alt={`Step ${stepNum} Off`}
                      className="absolute inset-0 w-full h-full"
                    />
                    {/* Foreground Dot (On state fades/transitions) */}
                    <img
                      src={progressDot}
                      alt={`Step ${stepNum} ${isActive ? 'On' : ''}`}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      } ${isCurrent ? 'animate-pulse-fade' : ''}`}
                      style={{ pointerEvents: 'auto' }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
