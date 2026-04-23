import React, { useState } from 'react';

const OCRHandler = ({ onTextExtracted, onProcessingChange }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const extractTextFromImage = async (file) => {
        // Determine file type
        const formData = new FormData();
        formData.append('file', file);

        const API_URL = import.meta.env.VITE_API_URL || '';
        const response = await fetch(`${API_URL}/api/extract-text`, {
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || 'Failed to extract text');
        }

        return result.text;
    };

    const handleFiles = async (e) => {
        const files = Array.from(e.target.files);

        if (files.length === 0) return;
        if (files.length > 2) {
            alert("Please select a maximum of 2 images.");
            return;
        }

        setIsProcessing(true);
        if (onProcessingChange) onProcessingChange(true);
        setStatusMessage('Analyzing with Gemini AI...');

        let combinedText = '';

        try {
            for (let i = 0; i < files.length; i++) {
                setStatusMessage(`Scanning image ${i + 1} of ${files.length}...`);
                const text = await extractTextFromImage(files[i]);
                combinedText += text + '\n\n';
            }

            setStatusMessage('Done!');
            onTextExtracted(combinedText);

        } catch (err) {
            console.error("OCR Error:", err);
            alert(`Analysis Failed: ${err.message}`);
        } finally {
            setIsProcessing(false);
            if (onProcessingChange) onProcessingChange(false);
            setStatusMessage('');
            // Reset input so same file can be selected again if needed
            e.target.value = null;
        }
    };

    return (
        <div className="mb-6 p-4 border-2 border-dashed border-blue-300 rounded-lg text-center bg-blue-50 hover:bg-blue-100 transition-colors">
            <label className="cursor-pointer flex flex-col items-center justify-center space-y-2">
                <span className="text-blue-800 font-bold flex items-center gap-2">
                    ✨ Scan with AI Intelligence
                </span>
                <span className="text-xs text-blue-600">
                    Upload screenshots (Spotify/Apple Music). We use Google Gemini to perfectly extract songs.
                </span>
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFiles}
                    className="hidden"
                    disabled={isProcessing}
                />
            </label>

            {isProcessing && (
                <div className="mt-4 flex justify-center items-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <div className="text-sm text-blue-600 font-bold animate-pulse">
                        {statusMessage}
                    </div>
                </div>
            )}
        </div>
    );
};

export default OCRHandler;
