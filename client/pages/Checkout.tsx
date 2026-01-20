import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { formatPrice } from '../lib/utils';
import {
  CheckCircle2, QrCode, Wallet, Truck, ArrowLeft,
  Clock, ShieldCheck, RefreshCw, X, ShoppingBag
} from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'cod' | ''>('');
  const [isPaid, setIsPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [orderNumber] = useState(`SP${Math.floor(100000 + Math.random() * 900000)}`);

  const [formData, setFormData] = useState({
    name: user?.fullName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    note: ''
  });

  /* ====================== SECURITY ====================== */
  useEffect(() => {
    if (!user && step !== 3) navigate('/cart');
  }, [user, step, navigate]);

  if (!user && step !== 3) return null;
  if (cart.length === 0 && step !== 3) {
    navigate('/');
    return null;
  }

  /* ====================== API CREATE ORDER ====================== */
const createOrder = async () => {
  const res = await fetch("http://localhost:3000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("shopphone_token")}`,
    },
    body: JSON.stringify({
      // ✅ ĐÚNG TÊN FIELD BACKEND
      totalPrice: total,

      // ✅ enum hợp lệ
      paymentMethod: paymentMethod === "qr" ? "qr" : "banking",

      items: cart.map((item) => ({
        // ✅ ĐÚNG TÊN FIELD
        product: item._id,

        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Create order failed");
  }

  return res.json();
};


  /* ====================== HANDLERS ====================== */
  const handleOrderInfo = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsPaid(true);
      setIsProcessing(false);
    }, 1500);
  };

  const finalizeOrder = async () => {
    if (paymentMethod === 'qr' && !isPaid) return;

    try {
      await createOrder();

      setStep(3);
      setShowToast(true);

      setTimeout(() => clearCart(), 100);
      setTimeout(() => setShowToast(false), 5000);
    } catch (err) {
      console.error(err);
      alert('❌ Đặt hàng thất bại. Vui lòng thử lại!');
    }
  };

  /* ====================== UI ====================== */
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl relative">

      {/* TOAST */}
      {showToast && (
        <div className="fixed top-24 right-4 z-[60] animate-in fade-in slide-in-from-right-10 duration-500">
          <div className="bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4">
            <CheckCircle2 size={24} />
            <div>
              <p className="font-bold">Đặt hàng thành công!</p>
              <p className="text-xs">Mã đơn: {orderNumber}</p>
            </div>
            <button onClick={() => setShowToast(false)}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Progress Stepper */}
      <div className="flex items-center justify-center mb-12">
        <div className={`flex flex-col items-center ${step >= 1 ? 'text-red-600' : 'text-gray-300'}`}>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold mb-2 transition-all duration-500 ${step >= 1 ? 'border-red-600 bg-red-600 text-white scale-110 shadow-lg' : 'border-gray-200 text-gray-400'}`}>1</div>
          <span className="font-bold text-[10px] uppercase tracking-widest">Thông tin</span>
        </div>
        <div className={`w-16 md:w-24 h-0.5 mx-2 mt-[-20px] transition-colors duration-500 ${step >= 2 ? 'bg-red-600' : 'bg-gray-100'}`}></div>
        <div className={`flex flex-col items-center ${step >= 2 ? 'text-red-600' : 'text-gray-300'}`}>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold mb-2 transition-all duration-500 ${step >= 2 ? 'border-red-600 bg-red-600 text-white scale-110 shadow-lg' : 'border-gray-200 text-gray-400'}`}>2</div>
          <span className="font-bold text-[10px] uppercase tracking-widest">Thanh toán</span>
        </div>
        <div className={`w-16 md:w-24 h-0.5 mx-2 mt-[-20px] transition-colors duration-500 ${step >= 3 ? 'bg-red-600' : 'bg-gray-100'}`}></div>
        <div className={`flex flex-col items-center ${step >= 3 ? 'text-red-600' : 'text-gray-300'}`}>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold mb-2 transition-all duration-500 ${step >= 3 ? 'border-red-600 bg-red-600 text-white scale-110 shadow-lg' : 'border-gray-200 text-gray-400'}`}>3</div>
          <span className="font-bold text-[10px] uppercase tracking-widest">Hoàn tất</span>
        </div>
      </div>

      {step === 1 && (
        <form onSubmit={handleOrderInfo} className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="lg:col-span-7 bg-white p-8 rounded-[2.5rem] border shadow-sm">
            <h3 className="font-bold text-xl mb-6 flex items-center gap-3">
              <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Truck size={20}/></div>
              Địa chỉ nhận hàng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5 ml-1">Họ tên người nhận</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Nhập tên người nhận" className="w-full border-gray-100 bg-gray-50 border rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-red-500/20 focus:outline-none focus:bg-white transition-all shadow-inner" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5 ml-1">Số điện thoại</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="0901 xxx xxx" className="w-full border-gray-100 bg-gray-50 border rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-red-500/20 focus:outline-none focus:bg-white transition-all shadow-inner" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5 ml-1">Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@gmail.com" className="w-full border-gray-100 bg-gray-50 border rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-red-500/20 focus:outline-none focus:bg-white transition-all shadow-inner" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-1.5 ml-1">Địa chỉ cụ thể</label>
                <textarea required rows={3} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="Số nhà, tên đường, phường/xã..." className="w-full border-gray-100 bg-gray-50 border rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-red-500/20 focus:outline-none focus:bg-white transition-all shadow-inner"></textarea>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-white p-6 rounded-[2.5rem] border shadow-sm">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <ShoppingBag size={20} className="text-red-600"/> Tóm tắt đơn hàng
              </h3>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item._id} className="flex gap-3 items-center">
                    <img src={item.image} className="w-14 h-14 object-contain bg-gray-50 rounded-xl p-1.5 border" alt="" />
                    <div className="flex-1 min-w-0">
                       <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</p>
                       <p className="text-xs text-gray-500 font-medium">Số lượng: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-sm text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-dashed pt-4 space-y-2">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Tạm tính</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-gray-800">Tổng cộng</span>
                  <span className="font-black text-2xl text-red-600">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
            <button type="submit" className="w-full bg-red-600 text-white font-black py-5 rounded-[2rem] hover:bg-red-700 transition-all shadow-xl shadow-red-200 active:scale-[0.98] uppercase tracking-wider">
              Tiếp tục thanh toán
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div className="max-w-2xl mx-auto animate-in fade-in zoom-in duration-500">
          <div className="bg-white p-10 rounded-[3rem] border shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            
            <h3 className="font-black text-2xl text-center mb-10 text-gray-800 tracking-tight">Chọn hình thức thanh toán</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              <button 
                type="button"
                onClick={() => { setPaymentMethod('qr'); setIsPaid(false); }}
                className={`flex flex-col items-center p-8 border-2 rounded-3xl transition-all duration-300 relative group ${paymentMethod === 'qr' ? 'border-red-600 bg-red-50 text-red-600 scale-[1.02]' : 'border-gray-100 hover:border-gray-200 text-gray-500 bg-gray-50/50'}`}
              >
                <div className={`p-4 rounded-2xl mb-4 transition-colors ${paymentMethod === 'qr' ? 'bg-red-600 text-white' : 'bg-white text-gray-400 group-hover:text-red-500'}`}>
                  <QrCode size={40} />
                </div>
                <span className="font-black text-sm uppercase">Chuyển khoản QR</span>
                <span className="text-[10px] mt-1.5 font-bold opacity-60 uppercase tracking-tighter italic">Xác nhận tự động</span>
                {paymentMethod === 'qr' && <CheckCircle2 className="absolute top-4 right-4 text-red-600" size={20} />}
              </button>
              
              <button 
                type="button"
                onClick={() => { setPaymentMethod('cod'); setIsPaid(false); }}
                className={`flex flex-col items-center p-8 border-2 rounded-3xl transition-all duration-300 relative group ${paymentMethod === 'cod' ? 'border-red-600 bg-red-50 text-red-600 scale-[1.02]' : 'border-gray-100 hover:border-gray-200 text-gray-500 bg-gray-50/50'}`}
              >
                <div className={`p-4 rounded-2xl mb-4 transition-colors ${paymentMethod === 'cod' ? 'bg-red-600 text-white' : 'bg-white text-gray-400 group-hover:text-red-500'}`}>
                  <Wallet size={40} />
                </div>
                <span className="font-black text-sm uppercase">Trả khi nhận hàng</span>
                <span className="text-[10px] mt-1.5 font-bold opacity-60 uppercase tracking-tighter italic">Thanh toán tiền mặt</span>
                {paymentMethod === 'cod' && <CheckCircle2 className="absolute top-4 right-4 text-red-600" size={20} />}
              </button>
            </div>

            {paymentMethod === 'qr' && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="bg-gray-50 p-8 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center relative overflow-hidden">
                  <div className={`flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border transition-colors ${isPaid ? 'bg-green-50 text-green-600 border-green-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
                    {isPaid ? <CheckCircle2 size={18} /> : <Clock size={18} className="animate-spin" />}
                    <span className="text-xs font-black uppercase tracking-widest">
                      {isPaid ? 'ĐÃ THANH TOÁN' : 'CHƯA TRẢ TIỀN'}
                    </span>
                  </div>

                  <div className={`relative group transition-all duration-700 ${isPaid ? 'opacity-30' : 'scale-105'}`}>
                    <div className={`absolute -inset-4 rounded-[2rem] blur-xl transition-opacity duration-1000 ${isPaid ? 'bg-green-500/20 opacity-100' : 'bg-red-500/10 opacity-50'}`}></div>
                    <div className="relative bg-white p-5 rounded-[2rem] shadow-2xl border-2 border-gray-100">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PAYMENT_FOR_${orderNumber}_AMOUNT_${total}`} 
                        alt="QR Code" 
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Cần thanh toán chính xác:</p>
                    <p className="font-black text-4xl text-red-600 tracking-tighter">{formatPrice(total)}</p>
                  </div>

                  {!isPaid ? (
                    <div className="mt-8 w-full max-w-xs">
                       <button 
                        disabled={isProcessing}
                        onClick={handleSimulatePayment}
                        className="w-full bg-gray-900 text-white font-black py-4 rounded-2xl hover:bg-black transition-all shadow-xl flex items-center justify-center gap-2 group active:scale-95"
                       >
                         {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <ShieldCheck size={20} className="group-hover:scale-110 transition-transform"/>}
                         {isProcessing ? 'ĐANG KIỂM TRA...' : 'XÁC NHẬN ĐÃ CHUYỂN'}
                       </button>
                    </div>
                  ) : (
                    <div className="mt-6 flex flex-col items-center animate-bounce">
                      <p className="text-green-600 font-black text-sm uppercase">Cảm ơn bạn đã thanh toán!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100 flex items-start gap-5 animate-in fade-in slide-in-from-top-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-red-600">
                  <Truck size={32} />
                </div>
                <div>
                  <h4 className="font-black text-red-900 mb-2 uppercase tracking-tight">Thanh toán khi nhận hàng</h4>
                  <p className="text-sm text-red-800/80 leading-relaxed font-medium">
                    Bạn sẽ trả số tiền <b>{formatPrice(total)}</b> cho nhân viên giao hàng. Vui lòng chuẩn bị sẵn tiền mặt và kiểm tra sản phẩm trước khi nhận.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-12 flex gap-5">
              <button 
                type="button"
                onClick={() => setStep(1)} 
                className="flex-1 py-4 text-gray-400 font-black flex items-center justify-center gap-2 hover:bg-gray-50 rounded-2xl transition-all uppercase text-xs tracking-widest"
              >
                <ArrowLeft size={16}/> QUAY LẠI
              </button>
              <button 
                type="button"
                onClick={finalizeOrder} 
                disabled={!paymentMethod || (paymentMethod === 'qr' && !isPaid)}
                className={`flex-[2] py-4.5 rounded-[2rem] font-black text-white shadow-2xl transition-all active:scale-[0.98] uppercase tracking-widest ${(!paymentMethod || (paymentMethod === 'qr' && !isPaid)) ? 'bg-gray-100 text-gray-300 shadow-none cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 shadow-red-200'}`}
              >
                {paymentMethod === 'cod' ? 'Xác nhận đơn hàng' : 'Hoàn tất thanh toán'}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-lg mx-auto text-center py-16 animate-in zoom-in duration-700">
          <div className="relative w-40 h-40 mx-auto mb-10">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20 duration-1000"></div>
            <div className="absolute -inset-4 bg-green-50 rounded-full opacity-50 blur-xl"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-green-400 to-green-600 text-white rounded-full flex items-center justify-center shadow-2xl ring-8 ring-green-50">
              <CheckCircle2 size={80} strokeWidth={2.5} />
            </div>
          </div>
          
          <h2 className="text-5xl font-black text-gray-900 mb-5 tracking-tighter">ĐẶT HÀNG THÀNH CÔNG!</h2>
          <div className="inline-block px-5 py-2 bg-gray-100 rounded-full text-gray-600 font-black text-sm mb-8 tracking-widest">
            MÃ ĐƠN HÀNG: {orderNumber}
          </div>
          
          <p className="text-gray-500 mb-12 px-6 leading-relaxed font-medium">
            ShopPhone đã tiếp nhận đơn hàng của bạn. Chúng tôi sẽ gọi điện thoại xác nhận lại thông tin trong ít phút nữa.
            <br/><span className="text-gray-400 text-xs italic font-normal mt-2 block">Dự kiến giao hàng trong 2-3 ngày làm việc.</span>
          </p>
          
          <div className="space-y-4 max-w-sm mx-auto">
             <button 
              onClick={() => navigate('/')} 
              className="w-full bg-red-600 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-red-200 hover:bg-red-700 transition-all uppercase tracking-widest active:scale-95"
             >
              Về trang chủ
             </button>
             <button 
              onClick={() => navigate('/profile')} 
              className="w-full py-4 text-gray-400 hover:text-red-600 font-black transition-colors uppercase text-xs tracking-widest flex items-center justify-center gap-2 group"
             >
              Theo dõi đơn hàng <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
