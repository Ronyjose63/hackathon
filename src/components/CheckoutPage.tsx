import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, ShieldCheck, ArrowLeft, CheckCircle2, Smartphone, Building2, QrCode, Globe, Copy, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutPageProps {
  items: CartItem[];
  total: number;
  onBack: () => void;
  onSuccess: () => void;
}

type PaymentMethod = 'card' | 'gpay' | 'banking';

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, total, onBack, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      setTimeout(() => {
        onSuccess();
      }, 3000);
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isCompleted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-neutral-900">Order Confirmed</h1>
          <p className="mt-4 text-neutral-500">Thank you for choosing Pacific Northwest X-Ray Inc. Your equipment is being prepared for shipment.</p>
          <p className="mt-2 text-sm text-neutral-400 italic">Redirecting you back to the store...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Equipment Store
        </button>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Payment Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl bg-white p-8 shadow-sm sm:p-12"
          >
            <div className="mb-8">
              <h2 className="font-serif text-2xl font-bold text-neutral-900">Payment Method</h2>
              <p className="mt-1 text-sm text-neutral-500">Select your preferred way to pay</p>
            </div>

            {/* Method Selector */}
            <div className="mb-10 grid grid-cols-3 gap-4">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-4 transition-all ${
                  paymentMethod === 'card' 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-neutral-100 bg-white text-neutral-400 hover:border-neutral-200'
                }`}
              >
                <CreditCard className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-widest">Card</span>
              </button>
              <button
                onClick={() => setPaymentMethod('gpay')}
                className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-4 transition-all ${
                  paymentMethod === 'gpay' 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-neutral-100 bg-white text-neutral-400 hover:border-neutral-200'
                }`}
              >
                <Smartphone className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-widest">GPay</span>
              </button>
              <button
                onClick={() => setPaymentMethod('banking')}
                className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-4 transition-all ${
                  paymentMethod === 'banking' 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-neutral-100 bg-white text-neutral-400 hover:border-neutral-200'
                }`}
              >
                <Globe className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-widest">Net Banking</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {paymentMethod === 'card' && (
                <motion.form
                  key="card-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Email Address</label>
                      <input
                        required
                        type="email"
                        className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        placeholder="hospital@admin.com"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Card Information</label>
                      <div className="mt-2 relative">
                        <input
                          required
                          type="text"
                          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          placeholder="0000 0000 0000 0000"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Expiry Date</label>
                      <input
                        required
                        type="text"
                        className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        placeholder="MM / YY"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">CVC</label>
                      <input
                        required
                        type="text"
                        className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        placeholder="123"
                      />
                    </div>
                  </div>
                  <button
                    disabled={isProcessing}
                    type="submit"
                    className="w-full rounded-full bg-neutral-900 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800 disabled:opacity-50"
                  >
                    {isProcessing ? 'Processing Transaction...' : `Pay $${total.toLocaleString()}`}
                  </button>
                </motion.form>
              )}

              {paymentMethod === 'gpay' && (
                <motion.div
                  key="gpay-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <QrCode className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900">Scan to Pay with GPay</h3>
                  <p className="mt-2 text-sm text-neutral-500">Use your Google Pay app to scan the QR code below</p>
                  
                  <div className="mt-8 rounded-3xl border-2 border-neutral-100 p-6 bg-white shadow-inner">
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=pnw.xray@bank&pn=Pacific%20Northwest%20X-Ray%20Inc&am=1.00&cu=USD" 
                      alt="GPay QR Code" 
                      className="h-48 w-48"
                    />
                  </div>
                  
                  <div className="mt-8 w-full">
                    <button
                      onClick={handleSubmit}
                      disabled={isProcessing}
                      className="w-full rounded-full bg-neutral-900 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800 disabled:opacity-50"
                    >
                      {isProcessing ? 'Verifying Payment...' : 'I have completed the payment'}
                    </button>
                  </div>
                </motion.div>
              )}

              {paymentMethod === 'banking' && (
                <motion.div
                  key="banking-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <Building2 className="h-5 w-5 text-neutral-400" />
                      <h3 className="font-bold text-neutral-900">Bank Transfer Details</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Bank Name</p>
                          <p className="text-sm font-medium text-neutral-900">Global Medical Trust Bank</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Account Name</p>
                          <p className="text-sm font-medium text-neutral-900">Pacific Northwest X-Ray Inc</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Account Number</p>
                          <p className="text-sm font-mono font-medium text-neutral-900">8829 1002 4491 0023</p>
                        </div>
                        <button 
                          onClick={() => copyToClipboard('8829 1002 4491 0023')}
                          className="text-neutral-400 hover:text-blue-600 transition-colors"
                        >
                          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">SWIFT / BIC</p>
                          <p className="text-sm font-mono font-medium text-neutral-900">GMTB US 33</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-amber-50 p-4 flex gap-3">
                    <Globe className="h-5 w-5 text-amber-600 shrink-0" />
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Please include your Order ID as the reference for the transfer. Transfers may take 1-2 business days to process.
                    </p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={isProcessing}
                    className="w-full rounded-full bg-neutral-900 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800 disabled:opacity-50"
                  >
                    {isProcessing ? 'Confirming Receipt...' : 'Confirm Transfer Sent'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-10 rounded-2xl bg-blue-50 p-4 flex gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" />
              <p className="text-xs text-blue-800 leading-relaxed">
                Your transaction is secured with 256-bit SSL encryption. Pacific Northwest X-Ray Inc does not store your full payment details.
              </p>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <h2 className="font-serif text-2xl font-bold text-neutral-900">Order Summary</h2>
            <div className="mt-8 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="h-20 w-20 overflow-hidden rounded-xl bg-neutral-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <h3 className="text-sm font-medium text-neutral-900">{item.name}</h3>
                    <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
                    <p className="mt-1 text-sm font-semibold text-neutral-900">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto border-t border-neutral-200 pt-8">
              <div className="flex justify-between text-sm text-neutral-500">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-neutral-500">
                <span>Shipping</span>
                <span className="text-green-600 font-medium uppercase tracking-widest text-[10px]">Free</span>
              </div>
              <div className="mt-6 flex justify-between text-xl font-bold text-neutral-900">
                <span>Total Amount</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
