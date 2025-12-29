import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Lock, Truck, RotateCcw, Shield } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/contexts/CartContext";

export default function CheckoutPage() {
  const { items, total } = useCart();
  const [step, setStep] = useState(1);

  const deliveryFee = total >= 500 ? 0 : 49;
  const grandTotal = total + deliveryFee;

  return (
    <Layout>
      <div className="pt-24 md:pt-28 pb-16">
        <div className="container-wide">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="w-4 h-4" />
            Continue Shopping
          </Link>

          {/* Progress */}
          <div className="flex items-center gap-4 mb-12">
            {["Details", "Delivery", "Payment"].map((label, idx) => (
              <div key={label} className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step > idx + 1
                        ? "bg-accent text-accent-foreground"
                        : step === idx + 1
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className={step >= idx + 1 ? "font-medium" : "text-muted-foreground"}>
                    {label}
                  </span>
                </div>
                {idx < 2 && <div className="w-12 h-px bg-border" />}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-serif font-medium">Contact Details</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Smith" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" placeholder="+44 7700 900000" />
                    </div>
                  </div>
                  <Button onClick={() => setStep(2)} size="lg" className="w-full sm:w-auto">
                    Continue to Delivery
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-serif font-medium">Delivery Address</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" placeholder="123 High Street" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" placeholder="London" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postcode">Postcode</Label>
                      <Input id="postcode" placeholder="SW1A 1AA" />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button onClick={() => setStep(3)} size="lg">
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-serif font-medium">Payment</h2>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="4242 4242 4242 4242" />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button size="lg" className="gap-2">
                      <Lock className="w-4 h-4" />
                      Pay £{grandTotal.toLocaleString()}
                    </Button>
                  </div>
                </div>
              )}

              {/* Trust signals */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <Truck className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-sm font-medium">Free Delivery</p>
                    <p className="text-xs text-muted-foreground">On orders over £500</p>
                  </div>
                  <div>
                    <RotateCcw className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-sm font-medium">60-Night Trial</p>
                    <p className="text-xs text-muted-foreground">Sleep on it</p>
                  </div>
                  <div>
                    <Shield className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-sm font-medium">5-Year Warranty</p>
                    <p className="text-xs text-muted-foreground">Peace of mind</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-muted/50 rounded-xl p-6 sticky top-28">
                <h3 className="font-serif text-lg font-medium mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.size}</p>
                        <p className="text-sm mt-1">£{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>£{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span>{deliveryFee === 0 ? "Free" : `£${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-medium pt-3 border-t border-border">
                    <span>Total</span>
                    <span>£{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
