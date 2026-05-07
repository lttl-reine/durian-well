'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Truck, Package, Save, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

export default function AddOrderPage() {
  const { settings, addOrder } = useStore();
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    address: '',
    wholeKg: '',
    fleshKg: '',
    shippingFee: '',
    trackingCode: '',
    notes: '',
  });

  const numWhole = parseFloat(form.wholeKg) || 0;
  const numFlesh = parseFloat(form.fleshKg) || 0;
  const rawShip = parseFloat(form.shippingFee);
  
  // Auto calculate shipping
  let calculatedShip = 0;
  let isFreeShip = false;
  
  if (numWhole >= 10 || numFlesh > 0) {
    isFreeShip = true;
    calculatedShip = 0;
  } else if (!isNaN(rawShip)) {
    calculatedShip = rawShip;
  }

  const totalAmount = numWhole * settings.wholePrice + numFlesh * settings.fleshPrice + calculatedShip;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName || !form.phone) {
      alert('Vui lòng nhập Tên và Số điện thoại!');
      return;
    }
    
    addOrder({
      customerName: form.customerName,
      phone: form.phone,
      address: form.address,
      wholeKg: numWhole,
      fleshKg: numFlesh,
      shippingFee: calculatedShip,
      trackingCode: form.trackingCode,
      notes: form.notes,
      totalAmount,
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    
    // Reset form but keep address/ship maybe? No, reset all for new order
    setForm({
      customerName: '',
      phone: '',
      address: '',
      wholeKg: '',
      fleshKg: '',
      shippingFee: '',
      trackingCode: '',
      notes: '',
    });
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Tạo Đơn Hàng Mới</h1>
        <p className="text-slate-500 mt-2">Nhập thông tin nhanh chóng từ Livestream</p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl flex items-center gap-3 border border-green-200 shadow-sm animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-6 h-6" />
          <span className="font-medium">Tuyệt vời! Đã chốt đơn thành công.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-8">
        {/* Customer Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="bg-green-100 text-green-700 p-1.5 rounded-lg">1</span> 
            Thông tin Khách hàng
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tên khách hàng *</label>
              <input
                type="text"
                autoFocus
                required
                value={form.customerName}
                onChange={e => setForm({ ...form, customerName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                placeholder="Ví dụ: Chị Lan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Số điện thoại *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                placeholder="0912..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Địa chỉ giao hàng</label>
              <input
                type="text"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                placeholder="Số nhà, Tên đường, Quận, Thành phố"
              />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Product Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="bg-yellow-100 text-yellow-700 p-1.5 rounded-lg"><Package className="w-4 h-4"/></span> 
            Thông tin Sản phẩm
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <label className="block text-sm font-medium text-slate-700 mb-2">Sầu nguyên trái (kg)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={form.wholeKg}
                  onChange={e => setForm({ ...form, wholeKg: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none"
                  placeholder="0"
                />
                <span className="text-slate-500 font-medium">kg</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">Giá: {settings.wholePrice.toLocaleString()}đ / kg</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <label className="block text-sm font-medium text-slate-700 mb-2">Sầu dạng cơm (kg)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={form.fleshKg}
                  onChange={e => setForm({ ...form, fleshKg: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none"
                  placeholder="0"
                />
                <span className="text-slate-500 font-medium">kg</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">Giá: {settings.fleshPrice.toLocaleString()}đ / kg (Freeship)</p>
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Shipping & Payment Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 p-1.5 rounded-lg"><Truck className="w-4 h-4"/></span> 
            Vận chuyển & Thanh toán
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center justify-between">
                Phí vận chuyển (VNĐ)
                {isFreeShip && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Freeship áp dụng</span>}
              </label>
              <input
                type="number"
                min="0"
                value={isFreeShip ? 0 : form.shippingFee}
                onChange={e => setForm({ ...form, shippingFee: e.target.value })}
                disabled={isFreeShip}
                className={clsx(
                  "w-full px-4 py-2.5 rounded-xl border outline-none transition-all",
                  isFreeShip ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-white border-slate-200 focus:ring-2 focus:ring-blue-500"
                )}
                placeholder="Nhập phí ship"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mã vận đơn (nếu có)</label>
              <input
                type="text"
                value={form.trackingCode}
                onChange={e => setForm({ ...form, trackingCode: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all uppercase"
                placeholder="Ví dụ: GHTK12345..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Ghi chú đơn hàng</label>
              <input
                type="text"
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
                placeholder="Khách dặn dò thêm..."
              />
            </div>
          </div>
        </div>

        {/* Total & Submit */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-slate-400 text-sm font-medium">Tổng thanh toán</p>
            <p className="text-3xl font-bold text-green-400">
              {totalAmount.toLocaleString()} <span className="text-xl">đ</span>
            </p>
          </div>
          <button
            type="submit"
            className="w-full md:w-auto px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-green-500/30"
          >
            <Save className="w-5 h-5" />
            LƯU ĐƠN HÀNG
          </button>
        </div>
      </form>
    </div>
  );
}
