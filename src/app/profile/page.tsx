"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Package,
  Settings,
  Lock,
  LogOut,
  ChevronLeft,
  Check,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

const TABS = [
  { id: "orders", label: "طلباتي", icon: Package },
  { id: "settings", label: "إعدادات الحساب", icon: Settings },
  { id: "password", label: "تغيير كلمة المرور", icon: Lock },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("orders");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div
      className="min-h-screen bg-onyx text-pearl pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 relative overflow-hidden"
      dir="rtl"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-gold via-gold/60 to-gold/30 blur-[100px] opacity-10" />
        <div className="absolute bottom-1/4 right-5 w-56 h-56 rounded-full bg-gradient-to-tl from-emerald-deep via-emerald-deep/50 to-transparent blur-[120px] opacity-10" />
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">

        {/* ── Mobile: User Info Header ─────────────────────────── */}
        <div className="flex md:hidden items-center gap-4 mb-6 p-4 bg-white/5 border border-gold/10 rounded-2xl backdrop-blur-md">
          <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/30">
            <User className="w-6 h-6 text-gold" />
          </div>
          <div>
            <h2 className="font-amiri text-lg font-bold text-pearl leading-tight">
              مرحباً، {user?.name || "محمد"}
            </h2>
            <p className="text-gold/70 text-xs font-cairo">
              {user?.email || "mohamed@example.com"}
            </p>
          </div>
        </div>

        {/* ── Mobile: Horizontal Tab Bar ─────────────────────────── */}
        <div className="flex md:hidden gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 flex-shrink-0 px-4 py-2.5 rounded-xl font-cairo text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-gold text-onyx shadow-lg shadow-gold/20"
                    : "bg-white/5 text-pearl/60 border border-white/10 hover:bg-white/10 hover:text-pearl"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-2 flex-shrink-0 px-4 py-2.5 rounded-xl font-cairo text-sm font-bold bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            خروج
          </button>
        </div>

        {/* ── Desktop: Sidebar + Content ─────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-8">

          {/* Desktop Sidebar */}
          <div className="hidden md:block w-72 lg:w-80 flex-shrink-0">
            <div className="bg-white/5 border border-gold/10 rounded-3xl p-6 sticky top-28 backdrop-blur-md">
              {/* User Info */}
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gold/10">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/30 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <User className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <h2 className="font-amiri text-xl font-bold text-pearl mb-1">
                    مرحباً بك، {user?.name || "محمد"}
                  </h2>
                  <p className="text-gold/80 text-sm font-cairo">
                    {user?.email || "mohamed@example.com"}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex flex-col gap-2">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-4 w-full p-4 rounded-2xl font-cairo transition-all duration-300 group ${
                        isActive
                          ? "bg-gradient-to-r from-gold/20 to-transparent text-gold border-r-4 border-gold shadow-inner"
                          : "text-pearl/70 hover:bg-white/5 hover:text-pearl border-r-4 border-transparent"
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? "text-gold" : "text-pearl/50 group-hover:text-pearl/80"}`} />
                      <span className="font-bold text-base">{tab.label}</span>
                      {isActive && (
                        <ChevronLeft className="w-4 h-4 mr-auto text-gold" />
                      )}
                    </button>
                  );
                })}

                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="flex items-center gap-4 w-full p-4 rounded-2xl font-cairo text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-300 mt-6 border border-transparent hover:border-red-500/20 group"
                >
                  <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-bold text-base">تسجيل الخروج</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="bg-white/5 border border-gold/10 rounded-3xl p-5 sm:p-7 md:p-10 min-h-[500px] md:min-h-[600px] backdrop-blur-sm"
              >
                {activeTab === "orders" && <OrdersTab />}
                {activeTab === "settings" && <SettingsTab user={user} />}
                {activeTab === "password" && <PasswordTab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" dir="rtl">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowLogoutModal(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-sm bg-[#111] border border-red-500/20 rounded-3xl p-8 shadow-2xl shadow-black/50 text-center"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
                <LogOut className="w-7 h-7 text-red-400" />
              </div>

              <h3 className="font-amiri text-2xl font-bold text-pearl mb-2">تسجيل الخروج</h3>
              <p className="text-pearl/60 font-cairo text-sm mb-8 leading-relaxed">
                هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 px-5 py-3 rounded-2xl font-cairo font-bold text-sm text-pearl/70 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-pearl transition-all duration-200"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 px-5 py-3 rounded-2xl font-cairo font-bold text-sm text-white bg-red-500 hover:bg-red-600 border border-red-500 transition-all duration-200 shadow-lg shadow-red-500/20"
                >
                  نعم، تسجيل الخروج
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrdersTab() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const mockOrders = [
    {
      id: "#ORD-1029",
      date: "2024-05-12",
      status: "تم التوصيل",
      total: "12,500 ج.م",
      items: [
        { name: "سبحة عقيق يمني 48", quantity: 1, price: "12,500 ج.م", image: "/images/product-yusr.png" }
      ],
    },
    {
      id: "#ORD-0982",
      date: "2024-04-03",
      status: "قيد التنفيذ",
      total: "4,200 ج.م",
      items: [
        { name: "سبحة فاتوران ألماني", quantity: 1, price: "4,200 ج.م", image: "/images/product-faturan.png" }
      ],
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold/10">
        <h3 className="text-2xl sm:text-3xl font-amiri font-bold text-gold">
          طلباتي السابقة
        </h3>
        <span className="px-3 py-1 bg-gold/10 text-gold rounded-full text-sm font-cairo border border-gold/20">
          {mockOrders.length} طلبات
        </span>
      </div>

      <div className="space-y-4">
        {mockOrders.length > 0 ? (
          mockOrders.map((order, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={order.id}
              className="group bg-onyx-light/50 border border-white/5 rounded-2xl p-5 sm:p-6 hover:border-gold/30 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                  <span className="text-gold font-cairo font-bold text-lg">
                    {order.id}
                  </span>
                  <span className="text-pearl/40 text-xs mx-3">•</span>
                  <span className="text-pearl/60 text-sm font-cairo">
                    {order.date}
                  </span>
                </div>
                <div
                  className={`px-4 py-1.5 rounded-full text-xs font-cairo font-bold shadow-sm ${
                    order.status === "تم التوصيل"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                  }`}
                >
                  {order.status}
                </div>
              </div>
              <p className="text-pearl/70 font-cairo text-base mb-4 group-hover:text-gold-light transition-colors">
                {order.items.length} منتجات
              </p>
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-pearl/50 text-sm font-cairo">
                    الإجمالي
                  </span>
                  <span className="text-xl font-bold font-cairo text-pearl">
                    {order.total}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="px-5 py-2 rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-onyx transition-all font-cairo text-sm font-bold border border-gold/20"
                >
                  عرض المنتجات
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-onyx-light/30 rounded-2xl border border-white/5 border-dashed">
            <Package className="w-16 h-16 text-gold/20 mx-auto mb-4" />
            <p className="text-pearl/50 font-cairo text-lg">
              لا توجد طلبات سابقة بعد.
            </p>
            <button className="mt-4 px-6 py-2 bg-gold/10 text-gold rounded-full font-cairo hover:bg-gold hover:text-onyx transition-colors">
              تصفح منتجاتنا
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-onyx-medium border border-gold/20 rounded-3xl overflow-hidden shadow-2xl shadow-gold/5 max-h-[90vh] flex flex-col"
            >
              <div className="p-6 sm:p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div>
                  <h3 className="font-amiri text-2xl font-bold text-gold mb-1">المنتجات لطلب {selectedOrder.id}</h3>
                  <p className="text-pearl/60 text-sm font-cairo">{selectedOrder.date}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-xl bg-white/5 text-pearl/50 hover:text-gold hover:bg-white/10 transition-all">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1">
                <div className="space-y-4">
                  {selectedOrder.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-2xl bg-onyx-light/50 border border-white/5">
                      <div className="w-20 h-20 rounded-xl bg-onyx flex-shrink-0 relative overflow-hidden border border-white/10">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-cairo font-bold text-pearl text-lg">{item.name}</h4>
                        <p className="text-pearl/50 text-sm font-cairo mt-1">الكمية: {item.quantity}</p>
                      </div>
                      <div className="text-left">
                        <span className="font-cairo font-bold text-gold">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 sm:p-8 border-t border-white/5 bg-white/5 flex justify-between items-center">
                <span className="text-pearl/70 font-cairo text-lg">الإجمالي الكلي:</span>
                <span className="text-2xl font-bold font-cairo text-gold">{selectedOrder.total}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

function SettingsTab({ user }: { user: any }) {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-amiri font-bold text-gold mb-8 pb-4 border-b border-gold/10">
        إعدادات الحساب
      </h3>
      <form
        className="space-y-6 font-cairo max-w-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            الاسم بالكامل
          </label>
          <input
            type="text"
            defaultValue={user?.name || "محمد أحمد"}
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20"
          />
        </div>
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            defaultValue={user?.email || "mohamed@example.com"}
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20 text-left dir-ltr"
          />
        </div>
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            رقم الهاتف
          </label>
          <input
            type="tel"
            defaultValue={user?.phone || "01012345678"}
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20 text-left dir-ltr"
          />
        </div>

        <button className="group flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 mt-8 rounded-full bg-gradient-to-r from-gold to-gold-light text-onyx font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300">
          <Check className="w-5 h-5 group-hover:scale-110 transition-transform" />
          حفظ التعديلات
        </button>
      </form>
    </div>
  );
}

function PasswordTab() {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-amiri font-bold text-gold mb-8 pb-4 border-b border-gold/10">
        تغيير كلمة المرور
      </h3>
      <form
        className="space-y-6 font-cairo max-w-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            كلمة المرور الحالية
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20 text-left dir-ltr"
          />
        </div>
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            كلمة المرور الجديدة
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20 text-left dir-ltr"
          />
        </div>
        <div>
          <label className="block text-sm text-pearl/70 mb-2 pl-2">
            تأكيد كلمة المرور الجديدة
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-onyx-light/50 border border-white/10 rounded-2xl px-5 py-4 text-pearl focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all hover:border-white/20 text-left dir-ltr"
          />
        </div>

        <button className="group flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 mt-8 rounded-full bg-gradient-to-r from-gold to-gold-light text-onyx font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300">
          <Check className="w-5 h-5 group-hover:scale-110 transition-transform" />
          تحديث كلمة المرور
        </button>
      </form>
    </div>
  );
}
