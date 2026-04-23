import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout
} from '@stripe/react-stripe-js';

// Initialize Stripe with the publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ clientSecret, onCancel, logo }) => {
  if (!clientSecret) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl bg-[#e0dbd5] rounded-sm overflow-hidden flex flex-col h-[90vh] shadow-2xl">
        
        {/* Branded Header */}
        <div className="relative p-6 flex flex-col items-center border-b border-black/10 bg-white/50">
          <button 
            onClick={onCancel}
            className="absolute top-4 right-4 text-black/40 hover:text-black p-2 z-30 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          {logo && <img src={logo} alt="MxTape" className="h-6 mb-3 pointer-events-none" />}
          <h2 className="font-space-mono text-[8px] tracking-[0.3em] uppercase font-bold text-center" style={{ color: '#666666' }}>
            SECURE CHECKOUT
          </h2>
        </div>

        {/* Secure Stripe Content Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-white custom-scrollbar">
          <div className="max-w-lg mx-auto py-4">
            <EmbeddedCheckoutProvider
              stripe={stripePromise}
              options={{ clientSecret }}
            >
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        </div>

        {/* Branded Footer */}
        <div className="p-4 text-center border-t border-black/10 bg-white/50">
          <p className="font-space-mono text-[8px] uppercase tracking-widest" style={{ color: '#666666' }}>
            SECURED BY STRIPE &bull; SHIPMENT VIA PRINTFUL
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
