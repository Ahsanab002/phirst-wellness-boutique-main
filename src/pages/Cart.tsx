
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Trash2 } from 'lucide-react';
import aiCartRobot from '@/assets/ai-cart-robot.png';
import bgImage from '@/assets/10.jpg';


const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
];

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const [country, setCountry] = useState('United States');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Alabama');
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');
  const [discount, setDiscount] = useState('');
  const [payment, setPayment] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = address ? 4.99 : 0;
  const total = subtotal + shipping;

  return (
    <div
  className="min-h-screen pt-24 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${bgImage})` }}
>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Delivery Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Delivery</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Country/Region</label>
                <select
                  className="w-full border rounded-md px-3 py-2 bg-background"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                >
                  <option>United States</option>
                  {/* Add more countries as needed */}
                </select>
              </div>
              <div className="flex gap-4">
                <Input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} />
                <Input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} />
              </div>
              <Input placeholder="Company (optional)" value={company} onChange={e => setCompany(e.target.value)} />
              <Input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
              <Input placeholder="Apartment, suite, etc. (optional)" value={apartment} onChange={e => setApartment(e.target.value)} />
              <div className="flex gap-4">
                <Input placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
                <select
                  className="border rounded-md px-3 py-2 bg-background"
                  value={state}
                  onChange={e => setState(e.target.value)}
                >
                  {states.map(s => <option key={s}>{s}</option>)}
                </select>
                <Input placeholder="ZIP code" value={zip} onChange={e => setZip(e.target.value)} />
              </div>
              <Input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
              <div className="flex items-center gap-2 mt-2">
                <input type="checkbox" id="offers" className="accent-primary" />
                <label htmlFor="offers" className="text-xs text-muted-foreground">Yes, I want to receive offers and updates...</label>
              </div>
            </form>
          </div>
          {/* Cart Summary */}
          <div>
            <Card className="wellness-card p-8 sticky top-32 shadow-2xl animate-fade-in"
              >
              <div className="flex flex-col gap-4 mb-6">
                {cart.length === 0 ? (
                  <div className="text-center text-muted-foreground text-lg font-semibold flex flex-col items-center justify-center animate-fade-in">
                    <img src={aiCartRobot} alt="Empty Cart" className="w-24 h-24 mb-4 opacity-70 animate-bounce-slow" />
                    Your cart is empty.
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border" />
                      <div className="flex-1">
                        <div className="font-semibold text-base">{item.name}</div>
                        <div className="text-sm text-muted-foreground">${item.price.toFixed(2)} x {item.quantity}</div>
                      </div>
                      <Button size="icon" variant="ghost" onClick={() => removeFromCart(item.id)}>
                        <Trash2 className="h-5 w-5 text-destructive" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
              <div className="mb-4">
                <Input
                  placeholder="Discount code or gift card"
                  value={discount}
                  onChange={e => setDiscount(e.target.value)}
                  className="mb-2"
                />
                <Button className="w-full mb-2" variant="outline">Apply</Button>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal · {cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>{address ? `$${shipping.toFixed(2)}` : <span className="text-muted-foreground">Enter shipping address</span>}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-semibold text-lg">Total</span>
                <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
              </div>
              <Button className="w-full py-4 text-lg font-bold bg-primary hover:bg-primary/90 transition-all rounded-2xl shadow-lg" disabled={cart.length === 0}>
                Place Order
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
