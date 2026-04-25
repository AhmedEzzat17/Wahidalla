"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, LogOut, AlertTriangle } from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";

// ─── Import useAuth with explicit extension path to avoid TS module resolution issues ──
import { useAuth } from "../../hooks/useAuth";
import { adminNavigation } from "@/components/admin/NavigationConfig";

// ─── Sidebar Content ────────────────────────────────────────────────────────
function LogoutModal({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      key="logout-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0 }}
      onClick={onCancel}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 16 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-[#111] border border-white/[0.08] rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.8)] overflow-hidden"
        dir="rtl"
      >
        <div className="p-6">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-6 h-6 text-red-400" strokeWidth={2} />
          </div>
          <h3 className="font-amiri text-xl font-bold text-pearl text-center mb-2">
            تسجيل الخروج
          </h3>
          <p className="font-cairo text-sm text-pearl/50 text-center leading-relaxed">
            هل أنت متأكد أنك تريد تسجيل الخروج من لوحة التحكم؟
          </p>
        </div>
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-pearl/70 font-cairo text-sm font-bold hover:bg-white/10 hover:text-pearl transition-all"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-cairo text-sm font-bold hover:bg-red-500 hover:border-red-500 hover:text-white transition-all duration-200"
          >
            تسجيل الخروج
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SidebarContent({
  onLinkClick,
  onLogoutRequest,
}: {
  onLinkClick?: () => void;
  onLogoutRequest: () => void;
}) {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* ── Brand ─────────────────────────────────────────────────────── */}
      <div className="h-[68px] shrink-0 px-5 border-b border-white/[0.06] flex items-center">
        <Link
          href="/admin"
          onClick={onLinkClick}
          className="flex items-center gap-3 group w-full"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-gold/80 to-[#B8860B] flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_16px_rgba(212,175,55,0.2)] group-hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-shadow duration-500">
            <div className="absolute inset-[1px] rounded-[10px] bg-onyx flex items-center justify-center">
              <span className="font-amiri text-gold font-bold text-lg group-hover:scale-110 transition-transform duration-500">
                و
              </span>
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-amiri text-[18px] font-bold text-pearl tracking-widest">
              وحد الله
            </span>
            <span className="font-cairo text-[9px] text-gold/40 uppercase tracking-[0.25em]">
              Command Center
            </span>
          </div>
        </Link>
      </div>

      {/* ── Nav Links ─────────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-5 custom-scrollbar">
        {adminNavigation.map((section, idx) => (
          <div key={idx}>
            <p className="font-cairo text-[9px] font-bold text-white/20 uppercase tracking-[0.25em] mb-2 px-3">
              {section.section}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin" &&
                    pathname?.startsWith(`${item.href}/`));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onLinkClick}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-gold/[0.08] text-gold"
                        : "text-white/40 hover:text-white/80 hover:bg-white/[0.04]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-gold rounded-l-full shadow-[0_0_8px_rgba(212,175,55,0.9)]" />
                    )}
                    <Icon
                      className="w-4 h-4 shrink-0 transition-colors"
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    <span className="font-cairo text-[13px] font-medium tracking-wide">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ── User Footer ───────────────────────────────────────────────── */}
      <div className="shrink-0 px-3 py-4 border-t border-white/[0.06] space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
            <span className="font-cairo font-bold text-gold text-[13px]">
              {user?.name?.charAt(0) ?? "م"}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-cairo text-[13px] font-bold text-pearl truncate">
              {user?.name ?? "المدير العام"}
            </p>
            <p className="font-cairo text-[9px] text-gold/40 uppercase tracking-wider">
              {user?.role ?? "ADMIN"}
            </p>
          </div>
        </div>

        <button
          onClick={onLogoutRequest}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/[0.07] border border-red-500/[0.15] text-red-400 font-cairo text-xs font-bold hover:bg-red-500 hover:border-red-500 hover:text-white transition-all duration-200"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}

// ─── Admin Layout Wrapper ───────────────────────────────────────────────────
export default function AdminLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { logout } = useAuth();

  const handleConfirmLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    // The outer wrapper is the full-height flex container
    <div className="flex h-screen overflow-hidden bg-onyx" dir="rtl">
      {/* ══ DESKTOP SIDEBAR ══════════════════════════════════════════════
          - fixed on the right (RTL), full height, never scrolls with content
          - hidden below md breakpoint                                      */}
      <aside className="hidden md:flex w-60 flex-col h-screen bg-[#0d0d0d] border-l border-white/[0.06] shrink-0 z-30">
        <SidebarContent onLogoutRequest={() => setShowLogoutModal(true)} />
      </aside>

      {/* ══ MOBILE DRAWER ════════════════════════════════════════════════
          - only mounted when open, slides from right (RTL layout)         */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 h-full w-60 bg-[#0d0d0d] border-l border-white/[0.06] z-50 flex flex-col md:hidden shadow-[-20px_0_48px_rgba(0,0,0,0.5)]"
            >
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 left-4 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-gold hover:border-gold/30 transition-all"
              >
                <X className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
              <SidebarContent
                onLinkClick={() => setIsMobileOpen(false)}
                onLogoutRequest={() => {
                  setIsMobileOpen(false);
                  setShowLogoutModal(true);
                }}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ══ MAIN CONTENT AREA ════════════════════════════════════════════
          - takes remaining space, scrollable independently of sidebar     */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Sticky top header */}
        <AdminHeader onMenuClick={() => setIsMobileOpen(true)} />

        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-5 md:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <LogoutModal
            onConfirm={handleConfirmLogout}
            onCancel={() => setShowLogoutModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
