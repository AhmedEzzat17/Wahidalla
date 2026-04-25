"use client";

import { useRef, useState, useEffect } from "react";
import { Bell, Search, Menu, Settings, CheckCheck, Package, ShoppingBag, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

const routeNames: Record<string, string> = {
  "/admin": "مركز القيادة",
  "/admin/orders": "الطلبات والمبيعات",
  "/admin/inventory": "المخزون والمنتجات",
  "/admin/verifications": "المراجعات المالية",
  "/admin/crm": "إدارة العملاء",
  "/admin/settings": "إعدادات النظام",
};

// ─── Mock Notifications ──────────────────────────────────────────────────────
const mockNotifications = [
  {
    id: 1,
    icon: ShoppingBag,
    iconColor: "text-gold",
    iconBg: "bg-gold/10",
    title: "طلب جديد وارد",
    body: "طلب #ORD-2841 من العميل أحمد محمد بقيمة 4,200 ج.م",
    time: "منذ 5 دقائق",
    unread: true,
  },
  {
    id: 2,
    icon: Package,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10",
    title: "مخزون منخفض",
    body: "منتج \"عطر الفاخر 50مل\" - متبقي 3 وحدات فقط",
    time: "منذ 23 دقيقة",
    unread: true,
  },
  {
    id: 3,
    icon: CheckCheck,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-400/10",
    title: "تم تأكيد الدفع",
    body: "طلب #ORD-2839 تم التحقق من إيصال الدفع بنجاح",
    time: "منذ ساعة",
    unread: false,
  },
  {
    id: 4,
    icon: AlertCircle,
    iconColor: "text-red-400",
    iconBg: "bg-red-400/10",
    title: "تقرير نهاية الشهر",
    body: "حان وقت مراجعة الإحصائيات المالية لشهر أبريل",
    time: "منذ 3 ساعات",
    unread: false,
  },
];

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { user } = useAuth();
  const pathname = usePathname();
  const currentPage = routeNames[pathname || ""] || "لوحة التحكم";

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Close on click outside
  useEffect(() => {
    if (!notifOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifOpen]);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <header className="sticky top-0 z-30 h-20 px-6 lg:px-10 flex items-center justify-between backdrop-blur-xl bg-onyx/60 border-b border-gold/10">

      {/* Right Side (Title & Mobile Menu) */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -mr-2 text-pearl/70 hover:text-gold transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="font-amiri text-xl lg:text-2xl font-bold text-pearl drop-shadow-[0_2px_10px_rgba(212,175,55,0.2)]">
            {currentPage}
          </h2>
          <p className="font-cairo text-xs text-pearl/40 hidden sm:block">إدارة منصة وحد الله الفاخرة</p>
        </div>
      </div>

      {/* Left Side */}
      <div className="flex items-center gap-4 lg:gap-6">

        {/* Search Bar (Desktop Only) */}
        <div className="hidden md:flex items-center relative">
          <Search className="w-4 h-4 absolute right-4 text-gold/40" />
          <input
            type="text"
            placeholder="ابحث عن طلب، عميل..."
            className="w-56 bg-onyx-light border border-gold/10 rounded-full py-2 pr-10 pl-4 text-sm text-pearl placeholder:text-pearl/20 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/40 transition-all font-cairo"
          />
        </div>

        {/* ── Notifications ── */}
        <div ref={notifRef} className="relative">
          <button
            id="notifications-bell"
            onClick={() => setNotifOpen((v) => !v)}
            className="relative p-2.5 rounded-full bg-onyx-light border border-gold/10 text-pearl/70 hover:text-gold hover:border-gold/30 transition-all group"
          >
            <Bell className="w-5 h-5 transition-transform group-hover:rotate-12" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-crimson rounded-full border-2 border-onyx pulse-gold" />
            )}
          </button>

          {/* Dropdown Panel */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                key="notif-panel"
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute left-0 top-[calc(100%+12px)] w-80 bg-[#111111] border border-white/[0.08] rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] overflow-hidden z-50"
                dir="rtl"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-gold" />
                    <span className="font-cairo text-sm font-bold text-pearl">الإشعارات</span>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-crimson text-white text-[10px] font-cairo font-bold">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="font-cairo text-[11px] text-gold/70 hover:text-gold transition-colors"
                    >
                      تحديد الكل كمقروء
                    </button>
                  )}
                </div>

                {/* List */}
                <div className="divide-y divide-white/[0.04] max-h-72 overflow-y-auto custom-scrollbar">
                  {notifications.map((n) => {
                    const Icon = n.icon;
                    return (
                      <div
                        key={n.id}
                        onClick={() =>
                          setNotifications((prev) =>
                            prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x))
                          )
                        }
                        className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-white/[0.03] ${
                          n.unread ? "bg-gold/[0.03]" : ""
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full ${n.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                          <Icon className={`w-4 h-4 ${n.iconColor}`} strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-cairo text-xs font-bold text-pearl truncate">{n.title}</p>
                            {n.unread && (
                              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                            )}
                          </div>
                          <p className="font-cairo text-[11px] text-pearl/40 mt-0.5 leading-relaxed">{n.body}</p>
                          <p className="font-cairo text-[10px] text-pearl/20 mt-1">{n.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="px-4 py-3 border-t border-white/[0.06] text-center">
                  <button className="font-cairo text-xs text-gold/60 hover:text-gold transition-colors">
                    عرض جميع الإشعارات
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-px h-8 bg-gold/10 hidden sm:block" />

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="hidden sm:block text-left">
            <p className="font-cairo text-sm font-bold text-pearl group-hover:text-gold transition-colors">
              {user?.name || "المدير العام"}
            </p>
            <p className="font-cairo text-xs text-pearl/40">{user?.role === "admin" ? "Admin" : "Manager"}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center shadow-lg group-hover:shadow-gold/20 transition-all">
            <Settings className="w-5 h-5 text-gold" />
          </div>
        </div>

      </div>
    </header>
  );
}
