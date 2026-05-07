'use client';

import { useState } from 'react';
import { useStore, OrderStatus, Order } from '@/store/useStore';
import { Search, Printer, Trash2, ChevronDown, Check } from 'lucide-react';
import clsx from 'clsx';

export default function OrdersPage() {
  const { orders, updateOrderStatus, updateOrderTracking, deleteOrder } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'Tất cả'>('Tất cả');
  const [printingOrder, setPrintingOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchSearch =
      order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.phone.includes(search);
    const matchStatus = statusFilter === 'Tất cả' || order.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handlePrint = (order: Order) => {
    setPrintingOrder(order);
    setTimeout(() => {
      window.print();
      setPrintingOrder(null);
    }, 100);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Hide on print */}
      <div className="print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Danh Sách Đơn Hàng</h1>
            <p className="text-slate-500 mt-2">Quản lý và cập nhật trạng thái đơn</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm tên, SĐT..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none w-full sm:w-64"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none appearance-none bg-white font-medium"
            >
              <option value="Tất cả">Tất cả trạng thái</option>
              <option value="Chờ xử lý">Chờ xử lý</option>
              <option value="Đang giao">Đang giao</option>
              <option value="Đã giao">Đã giao</option>
              <option value="Đã hủy">Đã hủy</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Khách hàng</th>
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Sản phẩm</th>
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Tổng tiền</th>
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Trạng thái</th>
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Mã VĐ</th>
                  <th className="py-4 px-6 font-medium whitespace-nowrap">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      Không tìm thấy đơn hàng nào.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-semibold text-slate-900">{order.customerName}</p>
                        <p className="text-sm text-slate-500">{order.phone}</p>
                      </td>
                      <td className="py-4 px-6 text-sm">
                        {order.wholeKg > 0 && <div>Nguyên trái: <span className="font-medium text-slate-900">{order.wholeKg}kg</span></div>}
                        {order.fleshKg > 0 && <div>Cơm: <span className="font-medium text-slate-900">{order.fleshKg}kg</span></div>}
                      </td>
                      <td className="py-4 px-6">
                        <p className="font-bold text-green-600">{order.totalAmount.toLocaleString()}đ</p>
                        {order.shippingFee === 0 ? (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">Freeship</span>
                        ) : (
                          <span className="text-xs text-slate-500">Ship: {order.shippingFee.toLocaleString()}đ</span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className={clsx(
                            "text-sm font-medium px-3 py-1.5 rounded-lg border-0 cursor-pointer appearance-none outline-none ring-1 ring-inset",
                            order.status === 'Chờ xử lý' && "bg-yellow-50 text-yellow-700 ring-yellow-200 focus:ring-2 focus:ring-yellow-500",
                            order.status === 'Đang giao' && "bg-blue-50 text-blue-700 ring-blue-200 focus:ring-2 focus:ring-blue-500",
                            order.status === 'Đã giao' && "bg-green-50 text-green-700 ring-green-200 focus:ring-2 focus:ring-green-500",
                            order.status === 'Đã hủy' && "bg-red-50 text-red-700 ring-red-200 focus:ring-2 focus:ring-red-500"
                          )}
                        >
                          <option value="Chờ xử lý">Chờ xử lý</option>
                          <option value="Đang giao">Đang giao</option>
                          <option value="Đã giao">Đã giao</option>
                          <option value="Đã hủy">Đã hủy</option>
                        </select>
                      </td>
                      <td className="py-4 px-6">
                        <input
                          type="text"
                          value={order.trackingCode}
                          onChange={(e) => updateOrderTracking(order.id, e.target.value)}
                          placeholder="Mã VĐ..."
                          className="w-24 text-sm px-2 py-1.5 rounded border border-slate-200 outline-none focus:border-green-500 uppercase"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handlePrint(order)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="In hóa đơn"
                          >
                            <Printer className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Bạn có chắc muốn xóa đơn này?')) {
                                deleteOrder(order.id);
                              }
                            }}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa đơn"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Print View (Only visible when printing) */}
      {printingOrder && (
        <div className="hidden print:block absolute inset-0 bg-white p-8">
          <div className="max-w-md mx-auto border-2 border-slate-900 p-6 rounded-lg text-slate-900">
            <div className="text-center mb-6 border-b-2 border-dashed border-slate-300 pb-4">
              <h2 className="text-2xl font-bold uppercase">Hóa Đơn Sầu Riêng</h2>
              <p className="text-sm mt-1">Cảm ơn quý khách đã mua hàng!</p>
            </div>
            
            <div className="space-y-2 mb-6 text-sm">
              <p><span className="font-semibold">Khách hàng:</span> {printingOrder.customerName}</p>
              <p><span className="font-semibold">SĐT:</span> {printingOrder.phone}</p>
              <p><span className="font-semibold">Địa chỉ:</span> {printingOrder.address || '..........................................................'}</p>
              <p><span className="font-semibold">Ngày đặt:</span> {new Date(printingOrder.createdAt).toLocaleDateString('vi-VN')} {new Date(printingOrder.createdAt).toLocaleTimeString('vi-VN')}</p>
              {printingOrder.notes && (
                <p><span className="font-semibold">Ghi chú:</span> {printingOrder.notes}</p>
              )}
            </div>

            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="border-b-2 border-slate-900">
                  <th className="text-left py-2">Sản phẩm</th>
                  <th className="text-right py-2">SL</th>
                </tr>
              </thead>
              <tbody>
                {printingOrder.wholeKg > 0 && (
                  <tr className="border-b border-slate-200">
                    <td className="py-2">Sầu nguyên trái</td>
                    <td className="text-right font-medium">{printingOrder.wholeKg} kg</td>
                  </tr>
                )}
                {printingOrder.fleshKg > 0 && (
                  <tr className="border-b border-slate-200">
                    <td className="py-2">Sầu dạng cơm</td>
                    <td className="text-right font-medium">{printingOrder.fleshKg} kg</td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="space-y-2 text-sm border-t-2 border-slate-900 pt-4">
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                <span className="font-medium">{printingOrder.shippingFee === 0 ? 'Freeship' : `${printingOrder.shippingFee.toLocaleString()}đ`}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Tổng cộng:</span>
                <span>{printingOrder.totalAmount.toLocaleString()}đ</span>
              </div>
            </div>

            {printingOrder.trackingCode && (
              <div className="mt-6 text-center">
                <p className="text-xs text-slate-500 mb-1">Mã Vận Đơn</p>
                <p className="font-mono font-bold text-lg border border-slate-900 py-1">{printingOrder.trackingCode}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
