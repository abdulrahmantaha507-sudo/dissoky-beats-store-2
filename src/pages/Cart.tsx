import { useCart } from "../contexts/CartContext";
import { Trash2, ShoppingBag, ArrowRight, Music, ShieldCheck } from "lucide-react";
import { formatPrice } from "../lib/utils";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { toast } from "sonner";

export default function Cart() {
  const { items, removeFromCart, total, clearCart } = useCart();

  const handlePaymentSuccess = (details: any) => {
    toast.success("Payment successful! Your beats are ready for download.");
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-60 max-w-7xl mx-auto px-4 text-center">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-accent/20">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6">Your cart is empty</h1>
        <p className="text-brand-accent/60 mb-12 max-w-md mx-auto">
          Looks like you haven't added any sonic textures to your collection yet.
        </p>
        <Link
          to="/beats"
          className="inline-flex h-16 px-10 bg-brand-accent text-brand-black rounded-full items-center justify-center gap-3 font-bold uppercase tracking-widest hover:scale-105 transition-transform"
        >
          Browse Beats <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-40 max-w-7xl mx-auto px-4">
      <h1 className="text-5xl md:text-7xl font-black mb-16">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div
              layout
              key={item.beat.id}
              className="glass-dark p-6 rounded-2xl border border-white/5 flex items-center gap-6"
            >
              <img
                src={item.beat.coverUrl}
                alt={item.beat.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg uppercase tracking-tight truncate">{item.beat.title}</h3>
                <p className="text-xs text-brand-accent/40 font-mono uppercase tracking-widest mb-2">
                  {item.license} License
                </p>
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase opacity-40">
                  <span className="flex items-center gap-1"><Music size={10} /> {item.beat.bpm} BPM</span>
                  <span>{item.beat.key}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg mb-2">{formatPrice(item.beat.price)}</p>
                <button
                  onClick={() => removeFromCart(item.beat.id)}
                  className="text-red-500/60 hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl border-white/5">
            <h3 className="text-xl font-bold mb-8 uppercase tracking-widest">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-brand-accent/60">Subtotal</span>
                <span className="font-bold">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-accent/60">Tax</span>
                <span className="font-bold">$0.00</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="text-lg font-bold uppercase tracking-widest">Total</span>
                <span className="text-3xl font-black text-brand-accent">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <PayPalScriptProvider options={{ "client-id": "test" }}>
                <PayPalButtons
                  style={{ layout: "vertical", color: "silver", shape: "pill", label: "checkout" }}
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      purchase_units: [
                        {
                          amount: {
                            value: total.toString(),
                          },
                        },
                      ],
                    });
                  }}
                  onApprove={(data, actions) => {
                    return actions.order!.capture().then(handlePaymentSuccess);
                  }}
                />
              </PayPalScriptProvider>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-mono uppercase opacity-30">
              <ShieldCheck size={14} /> Secure Encrypted Checkout
            </div>
          </div>

          <div className="p-6 glass-dark rounded-2xl border border-white/5">
            <h4 className="font-bold text-xs uppercase tracking-widest mb-4">License Agreement</h4>
            <p className="text-[10px] text-brand-accent/40 leading-relaxed">
              By completing your purchase, you agree to the terms of the DISSOKY Licensing Agreement. All sales are final for digital products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
