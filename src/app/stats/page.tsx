'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { TrendingUp, Settings2, Package, Save, CheckCircle2 } from 'lucide-react';

export default function StatsPage() {
  const { orders, settings, updateSettings } = useStore();
  const [success, setSuccess] = useState(false);
  const [localSettings, setLocalSettings] = useState(settings);

  // Stats calculation
  const today = new Date().toLocaleDateString();
  const todayOrders = orders.filter(o => new Date(o.createdAt).toLocaleDateString() === today);
  
  const totalWholeKgToday = todayOrders.reduce((sum, o) => sum + o.wholeKg, 0);
  const totalFleshKgToday = todayOrders.reduce((sum, o) => sum + o.fleshKg, 0);
  const revenueToday = todayOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const totalWholeKgAll = orders.reduce((sum, o) => sum + o.wholeKg, 0);
  const totalFleshKgAll = orders.reduce((sum, o) => sum + o.fleshKg, 0);
  const revenueAll = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Thống Kê & Cài Đặt</h1>
        <p className="text-slate-500 mt-2">Tổng hợp doanh thu và thiết lập giá bán</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Stats Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
            <TrendingUp className="text-blue-500 w-6 h-6" />
            Hôm nay
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-sm font-medium mb-1">Doanh thu</p>
              <p className="text-2xl font-bold text-slate-900">{revenueToday.toLocaleString()}đ</p>
              <p className="text-xs text-slate-400 mt-2">{todayOrders.length} đơn hàng</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-sm font-medium mb-1">Sản lượng</p>
              <p className="text-xl font-bold text-slate-900">{totalWholeKgToday}kg <span className="text-sm font-normal text-slate-500">trái</span></p>
              <p className="text-xl font-bold text-slate-900">{totalFleshKgToday}kg <span className="text-sm font-normal text-slate-500">cơm</span></p>
            </div>
          </div>

          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800 pt-4">
            <Package className="text-purple-500 w-6 h-6" />
            Toàn thời gian
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-sm font-medium mb-1">Tổng doanh thu</p>
              <p className="text-2xl font-bold text-slate-900">{revenueAll.toLocaleString()}đ</p>
              <p className="text-xs text-slate-400 mt-2">{orders.length} đơn hàng</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-sm font-medium mb-1">Tổng sản lượng</p>
              <p className="text-xl font-bold text-slate-900">{totalWholeKgAll}kg <span className="text-sm font-normal text-slate-500">trái</span></p>
              <p className="text-xl font-bold text-slate-900">{totalFleshKgAll}kg <span className="text-sm font-normal text-slate-500">cơm</span></p>
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800 mb-6">
            <Settings2 className="text-slate-500 w-6 h-6" />
            Cài đặt Giá
          </h2>

          {success && (
            <div className="mb-6 p-3 bg-green-50 text-green-700 rounded-lg flex items-center gap-2 border border-green-200 text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">Đã lưu cài đặt giá mới!</span>
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Giá Sầu nguyên trái (VNĐ/kg)</label>
              <input
                type="number"
                required
                value={localSettings.wholePrice}
                onChange={e => setLocalSettings({ ...localSettings, wholePrice: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none"
              />
              <p className="text-xs text-slate-500 mt-1">Điều kiện: $\ge$ 10kg sẽ được Freeship tự động.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Giá Sầu dạng cơm (VNĐ/kg)</label>
              <input
                type="number"
                required
                value={localSettings.fleshPrice}
                onChange={e => setLocalSettings({ ...localSettings, fleshPrice: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none"
              />
              <p className="text-xs text-slate-500 mt-1">Sầu dạng cơm luôn được Freeship mặc định.</p>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              Lưu Cài Đặt
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
