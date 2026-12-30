import { useState } from 'react';
import { Check, Copy, ExternalLink, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SUBSCRIPTION_CONFIG, copyTextToClipboard } from '../config';

type QrMode = 'address' | 'transfer';

export function PaymentPanel() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [qrMode, setQrMode] = useState<QrMode>('address');

  const transferUri = `ton://transfer/${SUBSCRIPTION_CONFIG.wallet}`;
  const qrValue = qrMode === 'address' ? SUBSCRIPTION_CONFIG.wallet : transferUri;

  async function handleCopyWallet() {
    setCopyError(false);
    const ok = await copyTextToClipboard(SUBSCRIPTION_CONFIG.wallet);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 3200);
    }
  }

  return (
    <aside
      id="payment"
      aria-label="تفاصيل الدفع عبر شبكة TON"
      className="rounded-2xl border border-[#1f3347] bg-[#0e1925] p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#1f3347] pb-5">
        <div>
          <p className="text-xs font-medium text-[#94a3b8]">طريقة الدفع المعتمدة</p>
          <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[#f8fafc]">
            تحويل شبكة {SUBSCRIPTION_CONFIG.network}
          </h2>
        </div>
        <div className="text-left shrink-0">
          <p className="text-xs text-[#94a3b8]">قيمة الاشتراك</p>
          <p
            className="mt-0.5 font-[var(--font-mono)] text-2xl font-semibold tabular-nums text-[#facc15]"
            dir="ltr"
          >
            {SUBSCRIPTION_CONFIG.price}
          </p>
        </div>
      </div>

      {/* Scannable QR Code */}
      <div className="mt-6 flex flex-col items-center">
        <div
          className="flex w-full items-center gap-1 rounded-lg bg-[#070d14] p-1"
          role="tablist"
          aria-label="وضع رمز QR"
        >
          <button
            type="button"
            role="tab"
            aria-selected={qrMode === 'address'}
            onClick={() => setQrMode('address')}
            className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15] ${
              qrMode === 'address'
                ? 'bg-[#16283a] text-[#f8fafc]'
                : 'text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            عنوان المحفظة
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={qrMode === 'transfer'}
            onClick={() => setQrMode('transfer')}
            className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15] ${
              qrMode === 'transfer'
                ? 'bg-[#16283a] text-[#f8fafc]'
                : 'text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            رابط تحويل TON
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-white p-4 shadow-sm">
          <QRCodeSVG
            value={qrValue}
            size={184}
            level="M"
            bgColor="#ffffff"
            fgColor="#070d14"
            title={
              qrMode === 'address'
                ? 'رمز QR لعنوان محفظة TON'
                : 'رمز QR لرابط التحويل المباشر عبر TON'
            }
          />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#94a3b8]">
          <QrCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {qrMode === 'address'
              ? 'امسح الرمز من محفظتك لنسخ عنوان TON مباشرة'
              : 'امسح الرمز لفتح شاشة التحويل في محفظة TON'}
          </span>
        </div>
      </div>

      {/* Wallet Address & Copy */}
      <div className="mt-6 border-t border-[#1f3347] pt-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#94a3b8]">
          <span>عنوان TON الخاص بك</span>
          <span className="font-[var(--font-mono)] text-[#cbd5e1]" dir="ltr">
            TON / GRAM
          </span>
        </div>

        <div
          id="walletAddr"
          dir="ltr"
          className="mt-2.5 select-all break-all rounded-lg bg-[#070d14] px-3.5 py-3 text-left font-[var(--font-mono)] text-[13px] leading-relaxed text-[#f8fafc]"
        >
          {SUBSCRIPTION_CONFIG.wallet}
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleCopyWallet}
            className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22c55e] ${
              copied
                ? 'bg-[#15803d] text-white'
                : 'bg-[#16a34a] text-white hover:bg-[#15803d] active:opacity-90'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تم نسخ عنوان محفظة TON بنجاح</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>نسخ عنوان المحفظة</span>
              </>
            )}
          </button>

          <a
            href={transferUri}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#243b53] bg-transparent px-5 py-2.5 text-sm font-medium text-[#e2e8f0] transition-colors duration-150 hover:border-[#3b5a78] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>فتح في محفظة TON</span>
          </a>
        </div>

        <p
          role="status"
          aria-live="polite"
          className={`mt-3 min-h-[20px] text-center text-xs ${
            copyError ? 'text-[#fde68a]' : 'text-[#86efac]'
          }`}
        >
          {copied
            ? 'تم نسخ العنوان إلى الحافظة — تأكد من اختيار شبكة TON عند الإرسال.'
            : copyError
              ? 'تعذّر النسخ التلقائي. يمكنك تحديد العنوان أعلاه ونسخه يدوياً.'
              : ''}
        </p>
      </div>
    </aside>
  );
}
