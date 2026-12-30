import { Crown, ShieldAlert } from 'lucide-react';
import { PaymentPanel } from './components/PaymentPanel';
import { ReceiptBuilder } from './components/ReceiptBuilder';
import { SUBSCRIPTION_CONFIG, buildTelegramReceiptUrl } from './config';

export default function App() {
  const quickTelegramUrl = buildTelegramReceiptUrl('');

  return (
    <div className="min-h-screen bg-[#070d14] text-[#f8fafc]">
      {/* Minimal 3-Zone Top Bar */}
      <header className="border-b border-[#162638] bg-[#070d14]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-[var(--font-display)] text-lg font-extrabold tracking-tight text-[#facc15]"
          >
            <Crown className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{SUBSCRIPTION_CONFIG.channelName}</span>
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden items-center gap-6 text-sm font-medium text-[#cbd5e1] md:flex"
          >
            <a
              href="#plan"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              تفاصيل الباقة
            </a>
            <a
              href="#payment"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              الدفع عبر TON
            </a>
            <a
              href="#activation"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              خطوات التفعيل
            </a>
          </nav>

          <a
            href={quickTelegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#22c55e] px-4 py-2 text-xs font-bold text-[#052e16] transition-colors duration-150 hover:bg-[#4ade80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15] sm:text-sm"
          >
            إرسال الإيصال
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        {/* Hero Proposition */}
        <section className="max-w-3xl pb-8 sm:pb-10">
          <p className="text-sm font-medium text-[#facc15]">
            قناة تليجرام خاصة · إدارة تلقائية للعضوية
          </p>
          <h1 className="mt-3 text-balance font-[var(--font-display)] text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-tight text-[#f8fafc]">
            اشتراك القناة الخاصة لمحتوى و{SUBSCRIPTION_CONFIG.channelName}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#94a3b8]">
            حوّل قيمة الاشتراك الشهري عبر شبكة{' '}
            <span className="font-[var(--font-mono)] text-[#e2e8f0]" dir="ltr">
              {SUBSCRIPTION_CONFIG.network}
            </span>{' '}
            وأرسل إثبات التحويل لتليجرام لتفعيل عضويتك والحصول على رابط الدخول الخاص بك.
          </p>
        </section>

        {/* Single-Instance Responsive Grid (RTL: Plan & Activation Right, Sticky Payment Left) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6">
          {/* Plan Summary Ledger */}
          <section
            id="plan"
            aria-labelledby="plan-heading"
            className="order-1 rounded-2xl border border-[#1f3347] bg-[#0e1925] p-6 sm:p-7 lg:col-span-7 lg:col-start-1 lg:row-start-1"
          >
            <h2
              id="plan-heading"
              className="font-[var(--font-display)] text-lg font-bold text-[#f8fafc] sm:text-xl"
            >
              تفاصيل الباقة
            </h2>

            <dl className="mt-4 divide-y divide-[#1a2c3e]">
              <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="shrink-0 text-[#94a3b8]">الباقة</dt>
                <dd className="text-left font-semibold text-[#f8fafc]">
                  {SUBSCRIPTION_CONFIG.planLabel}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="shrink-0 text-[#94a3b8]">السعر</dt>
                <dd className="text-left font-semibold text-[#facc15]">
                  {SUBSCRIPTION_CONFIG.priceDetail}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="shrink-0 text-[#94a3b8]">الشبكة المعتمدة</dt>
                <dd
                  className="text-left font-[var(--font-mono)] font-medium text-[#e2e8f0]"
                  dir="ltr"
                >
                  {SUBSCRIPTION_CONFIG.network} (TON / GRAM)
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="shrink-0 text-[#94a3b8]">الوصول</dt>
                <dd className="text-left font-medium text-[#f8fafc]">
                  {SUBSCRIPTION_CONFIG.accessLabel}
                </dd>
              </div>
            </dl>
          </section>

          {/* Payment Console (Single DOM instance for clean IDs & anchor scrolling) */}
          <div className="order-2 lg:sticky lg:top-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <PaymentPanel />
          </div>

          {/* Steps & Receipt Builder */}
          <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <ReceiptBuilder />
          </div>
        </div>

        {/* Important Network Warning */}
        <section
          role="note"
          aria-label="ملاحظة هامة حول شبكة التحويل"
          className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[#f59e0b]/35 bg-[#f59e0b]/10 p-5 text-sm leading-relaxed text-[#fde68a]"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#fbbf24]" aria-hidden="true" />
          <p>
            <strong className="font-bold text-[#fef3c7]">ملاحظة هامة:</strong> تأكد من إرسال التحويل
            عبر شبكة{' '}
            <strong className="font-[var(--font-mono)] font-semibold text-[#fef3c7]" dir="ltr">
              {SUBSCRIPTION_CONFIG.network}
            </strong>{' '}
            فقط لتجنب فقدان الأموال. بعد التحقق اليدوي، سيتم تفعيل عضويتك ومنحك رابط الدخول الخاص بك.
          </p>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#162638] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#94a3b8] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-[var(--font-display)] font-bold text-[#e2e8f0]">
              {SUBSCRIPTION_CONFIG.channelName}
            </span>
            <span aria-hidden="true">·</span>
            <span>اشتراك شهري عبر شبكة TON</span>
          </div>
          <a
            href={`https://t.me/${SUBSCRIPTION_CONFIG.adminUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#e2e8f0]"
          >
            التواصل للتأكيد:{' '}
            <span className="font-[var(--font-mono)]" dir="ltr">
              @{SUBSCRIPTION_CONFIG.adminUsername}
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
