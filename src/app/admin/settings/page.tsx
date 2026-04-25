"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, Bell, Shield, Palette, Save,
  Eye, EyeOff, Globe, Moon, Sun, Check,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

// ─── Section Card ────────────────────────────────────────────────────────────
function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
      className="bg-[#0f0f0f] border border-white/[0.06] rounded-2xl overflow-hidden"
    >
      <div className="flex items-center gap-4 px-6 py-5 border-b border-white/[0.06]">
        <div className="w-9 h-9 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-gold" strokeWidth={2} />
        </div>
        <div>
          <h3 className="font-amiri text-base font-bold text-pearl">{title}</h3>
          <p className="font-cairo text-xs text-pearl/40 mt-0.5">{subtitle}</p>
        </div>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </motion.div>
  );
}

// ─── Field Row ───────────────────────────────────────────────────────────────
function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
      <label className="font-cairo text-sm text-pearl/60 sm:w-40 shrink-0">{label}</label>
      <div className="flex-1">{children}</div>
    </div>
  );
}

// ─── Text Input ──────────────────────────────────────────────────────────────
function TextInput({ value, onChange, placeholder, disabled }: {
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className="w-full bg-onyx-light border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-pearl placeholder:text-pearl/20 font-cairo focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all disabled:opacity-40"
    />
  );
}

// ─── Toggle ──────────────────────────────────────────────────────────────────
function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-cairo text-sm text-pearl/60">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
          value ? "bg-gold" : "bg-white/10"
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200 ${
            value ? "right-0.5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

// ─── Theme Option ─────────────────────────────────────────────────────────
function ThemeOption({
  icon: Icon, label, active, onClick,
}: { icon: React.ElementType; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
        active
          ? "bg-gold/10 border-gold/30 text-gold"
          : "bg-white/[0.03] border-white/[0.06] text-pearl/40 hover:border-white/20 hover:text-pearl/70"
      }`}
    >
      <Icon className="w-5 h-5" strokeWidth={2} />
      <span className="font-cairo text-xs font-bold">{label}</span>
      {active && <Check className="w-3 h-3" />}
    </button>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────
export default function AdminSettingsPage() {
  const { user } = useAuth();

  // General
  const [name, setName] = useState(user?.name || "المدير العام");
  const [email, setEmail] = useState(user?.email || "admin@wahidalla.com");
  const [phone, setPhone] = useState("");
  const [lang, setLang] = useState("ar");

  // Security
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);

  // Notifications
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifStock, setNotifStock] = useState(true);
  const [notifPayments, setNotifPayments] = useState(true);
  const [notifReports, setNotifReports] = useState(false);
  const [notifEmail, setNotifEmail] = useState(true);

  // Appearance
  const [theme, setTheme] = useState<"dark" | "auto">("dark");

  const handleSave = (section: string) => {
    toast.success(`تم حفظ إعدادات ${section} بنجاح`);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700" dir="rtl">

      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-4"
      >
        <div className="w-11 h-11 rounded-2xl bg-gold/8 border border-gold/20 flex items-center justify-center">
          <Settings className="w-5 h-5 text-gold" strokeWidth={2} />
        </div>
        <div>
          <h1 className="font-amiri text-2xl md:text-3xl font-bold text-pearl">إعدادات النظام</h1>
          <p className="font-cairo text-sm text-pearl/40 mt-0.5">تخصيص وإدارة إعدادات لوحة التحكم</p>
        </div>
      </motion.div>

      {/* ── General Settings ── */}
      <SectionCard
        icon={User}
        title="المعلومات الشخصية"
        subtitle="تحديث بيانات حسابك الأساسية"
        delay={0.05}
      >
        <FieldRow label="الاسم الكامل">
          <TextInput value={name} onChange={setName} />
        </FieldRow>
        <FieldRow label="البريد الإلكتروني">
          <TextInput value={email} onChange={setEmail} />
        </FieldRow>
        <FieldRow label="رقم الجوال">
          <TextInput value={phone} onChange={setPhone} placeholder="+20 10x xxxx xxxx" />
        </FieldRow>
        <FieldRow label="الدور الوظيفي">
          <TextInput value={user?.role === "admin" ? "مدير النظام" : "مدير"} disabled />
        </FieldRow>
        <FieldRow label="اللغة">
          <div className="flex gap-3">
            {["ar", "en"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-cairo transition-all ${
                  lang === l
                    ? "bg-gold/10 border-gold/30 text-gold font-bold"
                    : "bg-white/[0.03] border-white/[0.06] text-pearl/40 hover:text-pearl/70"
                }`}
              >
                <Globe className="w-4 h-4" />
                {l === "ar" ? "العربية" : "English"}
              </button>
            ))}
          </div>
        </FieldRow>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => handleSave("المعلومات الشخصية")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold/10 border border-gold/30 text-gold font-cairo text-sm font-bold hover:bg-gold hover:text-onyx transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            حفظ التغييرات
          </button>
        </div>
      </SectionCard>

      {/* ── Security ── */}
      <SectionCard
        icon={Shield}
        title="الأمان والخصوصية"
        subtitle="إدارة كلمة المرور والمصادقة الثنائية"
        delay={0.1}
      >
        <FieldRow label="كلمة المرور الحالية">
          <div className="relative">
            <input
              type={showOld ? "text" : "password"}
              value={oldPass}
              onChange={(e) => setOldPass(e.target.value)}
              placeholder="أدخل كلمة المرور الحالية"
              className="w-full bg-onyx-light border border-white/[0.08] rounded-xl px-4 py-2.5 pr-10 text-sm text-pearl placeholder:text-pearl/20 font-cairo focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <button
              onClick={() => setShowOld(!showOld)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl/30 hover:text-pearl/60 transition-colors"
            >
              {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </FieldRow>
        <FieldRow label="كلمة المرور الجديدة">
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="أدخل كلمة المرور الجديدة"
              className="w-full bg-onyx-light border border-white/[0.08] rounded-xl px-4 py-2.5 pr-10 text-sm text-pearl placeholder:text-pearl/20 font-cairo focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <button
              onClick={() => setShowNew(!showNew)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl/30 hover:text-pearl/60 transition-colors"
            >
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </FieldRow>
        <FieldRow label="تأكيد كلمة المرور">
          <TextInput
            value={confirmPass}
            onChange={setConfirmPass}
            placeholder="أعد إدخال كلمة المرور الجديدة"
          />
        </FieldRow>
        <div className="pt-1 border-t border-white/[0.04]">
          <Toggle
            value={twoFactor}
            onChange={setTwoFactor}
            label="تفعيل المصادقة الثنائية (2FA)"
          />
          <p className="font-cairo text-[11px] text-pearl/30 mt-2 me-auto">
            تحمي حسابك بطبقة إضافية من الأمان عند تسجيل الدخول
          </p>
        </div>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => {
              if (!oldPass || !newPass) return toast.error("يرجى ملء جميع الحقول");
              if (newPass !== confirmPass) return toast.error("كلمة المرور غير متطابقة");
              handleSave("الأمان");
              setOldPass(""); setNewPass(""); setConfirmPass("");
            }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold/10 border border-gold/30 text-gold font-cairo text-sm font-bold hover:bg-gold hover:text-onyx transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            تحديث كلمة المرور
          </button>
        </div>
      </SectionCard>

      {/* ── Notifications ── */}
      <SectionCard
        icon={Bell}
        title="إعدادات الإشعارات"
        subtitle="اختر ما تريد تلقي إشعارات بشأنه"
        delay={0.15}
      >
        <Toggle value={notifOrders} onChange={setNotifOrders} label="إشعارات الطلبات الجديدة" />
        <Toggle value={notifStock} onChange={setNotifStock} label="تنبيهات المخزون المنخفض" />
        <Toggle value={notifPayments} onChange={setNotifPayments} label="تأكيدات الدفع والإيصالات" />
        <Toggle value={notifReports} onChange={setNotifReports} label="تقارير نهاية الشهر" />
        <div className="pt-1 border-t border-white/[0.04]">
          <Toggle value={notifEmail} onChange={setNotifEmail} label="استلام الإشعارات عبر البريد الإلكتروني" />
        </div>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => handleSave("الإشعارات")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold/10 border border-gold/30 text-gold font-cairo text-sm font-bold hover:bg-gold hover:text-onyx transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            حفظ التغييرات
          </button>
        </div>
      </SectionCard>

      {/* ── Appearance ── */}
      <SectionCard
        icon={Palette}
        title="المظهر والواجهة"
        subtitle="تخصيص شكل لوحة التحكم"
        delay={0.2}
      >
        <FieldRow label="وضع العرض">
          <div className="flex gap-3">
            <ThemeOption icon={Moon} label="داكن" active={theme === "dark"} onClick={() => setTheme("dark")} />
            <ThemeOption icon={Sun} label="تلقائي" active={theme === "auto"} onClick={() => setTheme("auto")} />
          </div>
        </FieldRow>
        <div className="pt-1 border-t border-white/[0.04]">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gold/[0.04] border border-gold/10">
            <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
              <span className="font-amiri text-gold font-bold text-lg">و</span>
            </div>
            <div>
              <p className="font-cairo text-sm font-bold text-pearl">الإصدار الحالي</p>
              <p className="font-cairo text-xs text-pearl/40">وحد الله Admin v2.0 — محدّث</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => handleSave("المظهر")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold/10 border border-gold/30 text-gold font-cairo text-sm font-bold hover:bg-gold hover:text-onyx transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            حفظ التغييرات
          </button>
        </div>
      </SectionCard>

    </div>
  );
}
