import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import PlaylistDetails from './components/PlaylistDetails';
import LinkSetup from './components/LinkSetup';
import ImageUpload from './components/ImageUpload';
import TracklistEditor from './components/TracklistEditor';
import ResultsScreen from './components/ResultsScreen';
import FrameChoice from './components/FrameChoice';
import SuccessScreen from './components/SuccessScreen';
import PreviewOverlay from './components/PreviewOverlay';
import CheckoutForm from './components/CheckoutForm';

// Assets
import logoHeaderGP from './svg-2/MxTape_logo_Header-GP.svg';
import horizLineMask from './svg-2/horizLineMask.svg';
import greyHorizPatt from './svg-2/GreyHorizPatt.svg';
import lBlueHorizPatt from './svg-2/LBlueHorizPatt.svg';
import progressDot from './svg-2/ProgressDot.svg';
import progressDotOff from './svg-2/ProgressDotOff.svg';
import dllButt from './svg-2/Shop/DLLozButt.svg';
import buyWallArtButt from './svg-2/Shop/BuyWallArtButt.svg';
import createNewButt from './svg-2/Shop/CreateNewButt.svg';
import blkBuyButt from './svg-2/Shop/BlkBuyButt.svg';
import whtBuyButt from './svg-2/Shop/WhtBuyButt.svg';
import backDldsButt from './svg-2/Shop/BackDlds.svg';
import inputFieldV2 from './svg-2/InputFieldV2.svg';
import inputFieldActive from './svg-2/InputFieldActive.svg';
import nextLargeMask from './svg-2/NextLargeMask.svg';
import nextLargOuter from './svg-2/NextLargOuter.svg';
import nextLargOuterOver from './svg-2/NextLargOuterOver.svg';
import nextLargePinkInner from './svg-2/NextLargePinkInner.svg';
import linQRAddMask from './svg-2/LinQRAddMask.svg';
import shrtButtOuterMsk from './svg-2/ShortBttn/ShrtButtOuterMsk.svg';
import shrtButtMiddOff from './svg-2/ShortBttn/ShrtButtMiddOff.svg';
import shrtButtMiddOn from './svg-2/ShortBttn/ShrtButtMiddOn.svg';
import shortButtInnerPink from './svg-2/ShortBttn/ShortButtInnerPink.svg';
import bgRoundMask from './svg-2/BigRoundBttn/BgRoundMask.svg';
import bgRoundOuterOff from './svg-2/BigRoundBttn/BgRoundOuterOff.svg';
import bgRoundOuterOn from './svg-2/BigRoundBttn/BgRoundOuterOn.svg';
import bgRoundInnerPnk from './svg-2/BigRoundBttn/BgRoundInnerPnk.svg';
import createMidMask from './svg-2/WideBttn/FullWidthMask.svg';
import createMidOff from './svg-2/WideBttn/FullWidthMidOff.svg';
import createMiddOn from './svg-2/WideBttn/FullWidthMidOn.svg';
import creatPinkInner from './svg-2/WideBttn/FulWidthPinkInner.svg';
import texture1 from './texture1.jpg';

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [playlistName, setPlaylistName] = useState('');
  const [creatorName, setCreatorName] = useState('');
  const [dateCreated, setDateCreated] = useState('');
  const [tracklist, setTracklist] = useState('');
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [frameColor, setFrameColor] = useState('black');
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [ocrStatusMsg, setOcrStatusMsg] = useState('');
  const [ocrComplete, setOcrComplete] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [checkoutClientSecret, setCheckoutClientSecret] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const step = params.get('step');
    if (step !== null) {
      setCurrentStep(parseInt(step, 10));
      
      // If jumping to results screen (5) or frame choice (6), provide a tiny placeholder if no data exists
      if ((step === '5' || step === '6' || step === '8') && !data) {
        const dummyPixel = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";
        setData({
          images: {
            front: dummyPixel,
            back: dummyPixel,
            canvas: dummyPixel
          }
        });
      }
    }
  }, []);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    if (files.length > 3) {
      alert('Please select a maximum of 3 images.');
      return;
    }
    setIsOcrProcessing(true);
    setOcrComplete(false);
    let combinedText = '';
    const API_URL = import.meta.env.VITE_API_URL || '';
    try {
      for (let i = 0; i < files.length; i++) {
        setOcrStatusMsg(`SCANNING ${i + 1}/${files.length}`);
        const formData = new FormData();
        formData.append('file', files[i]);
        const resp = await fetch(`${API_URL}/api/extract-text`, { method: 'POST', body: formData });
        const result = await resp.json();
        if (!resp.ok) throw new Error(result.error || 'Failed to extract text');
        combinedText += result.text + '\n\n';
      }
      setTracklist((prev) => prev ? prev + '\n' + combinedText : combinedText);
      setOcrStatusMsg('DONE!');
      setOcrComplete(true);
    } catch (err) {
      console.error('OCR Error:', err);
      const msg = err.message.toUpperCase();
      if (msg.includes('FAILED TO FETCH')) {
        setOcrStatusMsg('NETWORK ERROR');
      } else {
        setOcrStatusMsg(msg.length > 20 ? 'ERROR — TRY AGAIN' : msg);
      }
    } finally {
      setIsOcrProcessing(false);
      if (e.target) e.target.value = null;
    }
  };

  const formatTracklist = () => {
    let lines = tracklist.split('\n').filter(l => l.trim() !== '');
    let formatted = lines.map((line, idx) => {
      let cleanLine = line.replace(/^\s*\d+[.\-)]?\s*/, '');
      cleanLine = cleanLine.replace(/\s*[([]?\d{1,2}:\d{2}[)]?\s*$/, '');
      const num = String(idx + 1).padStart(2, '0');
      return `${num}.${cleanLine}`;
    });
    formatted = formatted.slice(0, 30);
    setTracklist(formatted.join('\n'));
  };

  const handleNext = () => {
    if (currentStep === 2) {
      formatTracklist();
    }
    setCurrentStep((c) => c + 1);
  };

  const handleBack = () => {
    setCurrentStep((c) => Math.max(0, c - 1));
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setCurrentStep(5);
    try {
      let finalDate = dateCreated;
      if (!finalDate) {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yy = String(today.getFullYear()).slice(-2);
        finalDate = `${dd}/${mm}/${yy}`;
      } else if (finalDate.includes('-')) {
        const [y, m, d] = finalDate.split('-');
        finalDate = `${d}/${m}/${y.slice(-2)}`;
      }

      const API_URL = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playlistName,
          creatorName,
          dateCreated: finalDate,
          tracklist,
          link
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Failed to generate art');
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async (base64Str, filename) => {
    try {
      // 1. Convert base64 to Blob
      const byteCharacters = atob(base64Str);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/jpeg' });

      // 2. Check if Web Share API is available and can share files
      const file = new File([blob], filename, { type: 'image/jpeg' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: filename,
        });
        return; 
      }
    } catch (err) {
      console.error('Share failed:', err);
    }

    // 3. Fallback: Standard <a> tag download (Desktop/Unsupported)
    const linkObj = document.createElement('a');
    linkObj.href = `data:image/jpeg;base64,${base64Str}`;
    linkObj.download = filename;
    document.body.appendChild(linkObj);
    linkObj.click();
    document.body.removeChild(linkObj);
  };

  const handleCheckout = async (priceId, isPhysical = false, shippingDetails = null) => {
    setCheckoutLoading(true);
    console.log("CHECKOUT START");
    try {
      const payload = { priceId };
      if (isPhysical && data?.images?.canvas) {
        payload.canvasImage = data.images.canvas;
        payload.frameColor = frameColor;
      } else if (!isPhysical && data?.images) {
        payload.digitalImages = { front: data.images.front, back: data.images.back, canvas: data.images.canvas };
      }

      const API_URL = import.meta.env.VITE_API_URL || '';
      const fetchUrl = `${API_URL}/api/create-checkout-session`;
      
      const response = await fetch(fetchUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Checkout initialization failed');
      
      if (result.clientSecret) {
        setCheckoutClientSecret(result.clientSecret);
      } else if (result.url) {
        window.location.href = result.url;
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert('Checkout failed: ' + err.message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const resetFlow = () => {
    setCurrentStep(0);
    setPlaylistName('');
    setCreatorName('');
    setDateCreated('');
    setTracklist('');
    setLink('');
    setData(null);
    setShowPreview(false);
    setOcrComplete(false);
    setOcrStatusMsg('');
  };

  return (
    <div className="h-[100dvh] w-full bg-[#e0dbd5] text-gray-900 font-typewriter flex justify-center overflow-hidden relative">
      <div className="grain-overlay pointer-events-none"></div>

      {checkoutClientSecret && (
        <CheckoutForm 
          clientSecret={checkoutClientSecret} 
          onCancel={() => setCheckoutClientSecret(null)}
          logo={logoHeaderGP}
          texture={texture1}
        />
      )}

      <div className="w-full max-w-[430px] h-full bg-[#e0dbd5] relative flex flex-col justify-center overflow-y-auto px-4 pb-20">
        <Header
          logoHeaderGP={logoHeaderGP}
          horizLineMask={horizLineMask}
          greyHorizPatt={greyHorizPatt}
        />

        <ProgressBar
          currentStep={currentStep}
          progressDot={progressDot}
          progressDotOff={progressDotOff}
          lBlueHorizPatt={lBlueHorizPatt}
        />

        {/* content container - z-index removed to allow children to escape the stacking context */}
        <div className="w-full flex justify-center relative">
          {currentStep === 0 && (
            <PlaylistDetails
              playlistName={playlistName}
              setPlaylistName={setPlaylistName}
              creatorName={creatorName}
              setCreatorName={setCreatorName}
              dateCreated={dateCreated}
              setDateCreated={setDateCreated}
              focusedField={focusedField}
              setFocusedField={setFocusedField}
              handleNext={handleNext}
              inputFieldV2={inputFieldV2}
              inputFieldActive={inputFieldActive}
              nextLargeMask={nextLargeMask}
              lBlueHorizPatt={lBlueHorizPatt}
              nextLargOuter={nextLargOuter}
              nextLargOuterOver={nextLargOuterOver}
              nextLargePinkInner={nextLargePinkInner}
            />
          )}

          {currentStep === 1 && (
            <LinkSetup
              link={link}
              setLink={setLink}
              focusedField={focusedField}
              setFocusedField={setFocusedField}
              handleBack={handleBack}
              handleNext={handleNext}
              linQRAddMask={linQRAddMask}
              lBlueHorizPatt={lBlueHorizPatt}
              inputFieldV2={inputFieldV2}
              inputFieldActive={inputFieldActive}
              shrtButtOuterMsk={shrtButtOuterMsk}
              shrtButtMiddOff={shrtButtMiddOff}
              shrtButtMiddOn={shrtButtMiddOn}
              shortButtInnerPink={shortButtInnerPink}
            />
          )}

          {currentStep === 2 && (
            <ImageUpload
              handleUpload={handleUpload}
              isOcrProcessing={isOcrProcessing}
              ocrStatusMsg={ocrStatusMsg}
              ocrComplete={ocrComplete}
              handleBack={handleBack}
              handleNext={handleNext}
              bgRoundMask={bgRoundMask}
              lBlueHorizPatt={lBlueHorizPatt}
              bgRoundOuterOff={bgRoundOuterOff}
              bgRoundOuterOn={bgRoundOuterOn}
              bgRoundInnerPnk={bgRoundInnerPnk}
              shrtButtOuterMsk={shrtButtOuterMsk}
              shrtButtMiddOff={shrtButtMiddOff}
              shrtButtMiddOn={shrtButtMiddOn}
              shortButtInnerPink={shortButtInnerPink}
            />
          )}

          {currentStep === 3 && (
            <TracklistEditor
              tracklist={tracklist}
              setTracklist={setTracklist}
              handleGenerate={handleGenerate}
              handleBack={handleBack}
              createMidMask={createMidMask}
              lBlueHorizPatt={lBlueHorizPatt}
              createMidOff={createMidOff}
              createMiddOn={createMiddOn}
              creatPinkInner={creatPinkInner}
              shrtButtOuterMsk={shrtButtOuterMsk}
              shrtButtMiddOff={shrtButtMiddOff}
              shrtButtMiddOn={shrtButtMiddOn}
              shortButtInnerPink={shortButtInnerPink}
            />
          )}

          {currentStep === 5 && (
            <ResultsScreen
              loading={loading}
              data={data}
              playlistName={playlistName}
              setCurrentStep={setCurrentStep}
              resetFlow={resetFlow}
              downloadImage={downloadImage}
              error={error}
              DLLozButt={dllButt}
              BuyWallArtButt={buyWallArtButt}
              CreateNewButt={createNewButt}
              handleCheckout={handleCheckout}
              checkoutLoading={checkoutLoading}
            />
          )}

          {currentStep === 6 && (
            <FrameChoice
              frameColor={frameColor}
              setFrameColor={setFrameColor}
              handleCheckout={handleCheckout}
              checkoutLoading={checkoutLoading}
              setCurrentStep={setCurrentStep}
              BlkBuyButt={blkBuyButt}
              WhtBuyButt={whtBuyButt}
              BuyWallArtButt={buyWallArtButt}
              BackDldsButt={backDldsButt}
              data={data}
            />
          )}

          {currentStep === 7 && (
            <SuccessScreen resetFlow={resetFlow} />
          )}
        </div>
      </div>

      <PreviewOverlay
        showPreview={showPreview}
        setShowPreview={setShowPreview}
        playlistName={playlistName}
        creatorName={creatorName}
        dateCreated={dateCreated}
        tracklist={tracklist}
        link={link}
      />

      {/* RISOPRINT TEXTURE OVERLAY - Tiled, Overlay Blend Mode */}
      <div 
        className="fixed inset-0 pointer-events-none z-[45]" 
        style={{ 
          backgroundImage: `url(${texture1})`, 
          backgroundRepeat: 'repeat', 
          backgroundSize: '551px',
          mixBlendMode: 'overlay',
          opacity: 1
        }} 
      />

      {/* ANIMATED GLOBAL BORDER (7px) - Framing everything at z-index 40 (behind texture) */}
      <div className="fixed top-0 left-0 right-0 h-[7px] z-[40] pointer-events-none animated-border-bar"></div>
      <div className="fixed bottom-0 left-0 right-0 h-[7px] z-[40] pointer-events-none animated-border-bar-rev"></div>
      <div className="fixed top-[7px] bottom-[7px] left-0 w-[7px] z-[40] pointer-events-none animated-border-bar"></div>
      <div className="fixed top-[7px] bottom-[7px] right-0 w-[7px] z-[40] pointer-events-none animated-border-bar-rev"></div>
    </div>
  );
}

export default App;
