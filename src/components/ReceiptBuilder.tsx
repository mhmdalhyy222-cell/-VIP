import { useState } from 'react';
import { Check, Copy, Eye, EyeOff, Link2, Send } from 'lucide-react';
import {
  SUBSCRIPTION_CONFIG,
  buildReceiptMessage,
  buildTelegramReceiptUrl,
  copyTextToClipboard,
} from '../config';

const ACTIVATION_STEPS = [
  {
    index: '01',
    title: 'حوّل قيمة الاشتراك عبر شبكة TON',
    description: 'أرسل 5$ (أو ما يعادلها بـ TON / GRAM) إلى عنوان المحفظة الظاهر عبر شبكة TON حصراً.',
  },
  {
    index: '02',
    title: 'جهّز بيانات التحويل وأرسل الإيصال',
    description: 'أدخل رقم العملية (TXID) أو اسم حسابك في تليجرام أدناه، ثم أرسل الرسالة للخاص وأرفق لقطة الشاشة.',
  },
  {
    index: '03',
    title: 'تحقق وتفعيل فوري للعضوية',
    description: 'بعد التحقق اليدوي من الإيصال، سيتم تفعيل عضويتك ومنحك رابط الدخول الخاص بالقناة.',
  },
] as const;

export function ReceiptBuilder() {
  const [senderInfo, setSenderInfo] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'success' | 'warn' } | null>(null);

  const preparedMessage = buildReceiptMessage(senderInfo);
  const telegramUrl = buildTelegramReceiptUrl(senderInfo);

  function showTempFeedback(text: string, tone: 'success' | 'warn') {
    setFeedback({ text, tone });
    window.setTimeout(() => {
      setFeedback((curr) => (curr?.text === text ? null : curr));
    }, 3000);
  }

  async function handleCopyMessage() {
    const ok = await copyTextToClipboard(preparedMessage);
    if (ok) {
      setCopiedMsg(true);
      showTempFeedback('تم نسخ رسالة الإيصال الجاهزة.', 'success');
      window.setTimeout(() => setCopiedMsg(false), 2600);
    } else {
      showTempFeedback('انسخ الرسالة يدوياً من المعاينة أو من نافذة تليجرام.', 'warn');
    }
  }

  async function handleCopyInvite() {
    const ok = await copyTextToClipboard(SUBSCRIPTION_CONFIG.inviteLink);
    if (ok) {
      setCopiedInvite(true);
      showTempFeedback('تم نسخ رابط الدعوة الخاص بالقناة.', 'success');
      window.setTimeout(() => setCopiedInvite(false), 2400);
    } else {
      showTempFeedback('تعذّر نسخ رابط الدعوة. يمكنك نسخه يدوياً.', 'warn');
    }
  }

  return (
    <section
      id="activation"
      aria-labelledby="activation-heading"
      className="rounded-2xl border border-[#1f3347] bg-[#0e1925] p-6 sm:p-7"
    >
      <div className="border-b border-[#1f3347] pb-4">
        <h2
          id="activation-heading"
          className="font-[var(--font-display)] text-lg font-bold text-[#f8fafc] sm:text-xl"
        >
          خطوات التفعيل وتأكيد الإيصال
        </h2>
        <p className="mt-1 text-sm text-[#94a3b8]">
          اتبع الخطوات بالترتيب لإتمام الاشتراك وتفعيل رابط الدخول الخاص بك.
        </p>
      </div>

      {/* Editorial Numbered Steps */}
      <ol className="divide-y divide-[#1a2c3e] border-b border-[#1f3347]">
        {ACTIVATION_STEPS.map((step) => (
          <li key={step.index} className="flex items-start gap-4 py-4">
            <span
              className="mt-0.5 font-[var(--font-mono)] text-xs font-semibold tabular-nums text-[#facc15] shrink-0"
              dir="ltr"
            >
              {step.index}
            </span>
            <div className="min-w-0">
              <h3 className="text-[15px] font-semibold text-[#f1f5f9]">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#94a3b8]">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* TXID / Username Input */}
      <div className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="senderInfo" className="text-sm font-medium text-[#e2e8f0]">
            رقم العملية (TXID) أو اسم حسابك في تليجرام
          </label>
          <span className="text-xs text-[#94a3b8] whitespace-nowrap">اختياري</span>
        </div>

        <input
          id="senderInfo"
          type="text"
          value={senderInfo}
          onChange={(e) => setSenderInfo(e.target.value)}
          placeholder="مثال: @username أو رقم TXID"
          autoComplete="off"
          dir="auto"
          className="mt-2.5 w-full rounded-xl border border-[#243b53] bg-[#070d14] px-4 py-3 text-sm text-[#f8fafc] placeholder:text-[#64748b] transition-colors duration-150 focus:border-[#22c55e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/30"
        />

        {/* Toggle Message Preview */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs text-[#94a3b8]">
            المستلم على تليجرام:{' '}
            <span className="font-[var(--font-mono)] text-[#cbd5e1]" dir="ltr">
              @{SUBSCRIPTION_CONFIG.adminUsername}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#cbd5e1] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          >
            {showPreview ? (
              <>
                <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>إخفاء المعاينة</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>معاينة الرسالة</span>
              </>
            )}
          </button>
        </div>

        {showPreview && (
          <pre
            aria-label="معاينة رسالة الإيصال الجاهزة"
            className="mt-3 whitespace-pre-wrap rounded-xl border border-[#1f3347] bg-[#070d14] p-4 font-[var(--font-sans)] text-[13px] leading-relaxed text-[#e2e8f0]"
          >
            {preparedMessage}
          </pre>
        )}

        {/* Primary & Secondary Actions */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#22c55e] px-5 py-3 text-sm font-bold text-[#052e16] transition-colors duration-150 hover:bg-[#4ade80] active:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>إرسال الإيصال للخاص (تليجرام)</span>
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#243b53] bg-transparent px-5 py-3 text-sm font-medium text-[#e2e8f0] transition-colors duration-150 hover:border-[#3b5a78] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          >
            {copiedMsg ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-[#86efac]" aria-hidden="true" />
                <span>تم نسخ الرسالة</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>نسخ رسالة الإيصال</span>
              </>
            )}
          </button>
        </div>

        <p
          role="status"
          aria-live="polite"
          className={`mt-2.5 min-h-[18px] text-xs ${
            feedback?.tone === 'warn' ? 'text-[#fde68a]' : 'text-[#86efac]'
          }`}
        >
          {feedback?.text ?? ''}
        </p>
      </div>

      {/* Invite Link Note */}
      <div className="mt-4 flex flex-col gap-2 border-t border-[#1f3347] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs text-[#94a3b8]">رابط الدعوة للقناة (يُسلَّم / يُفعَّل بعد التأكيد)</p>
          <p
            id="inviteLink"
            dir="ltr"
            className="mt-1 truncate font-[var(--font-mono)] text-xs text-[#cbd5e1]"
          >
            {SUBSCRIPTION_CONFIG.inviteLink}
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopyInvite}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#243b53] px-3.5 py-2 text-xs font-medium text-[#e2e8f0] transition-colors duration-150 hover:border-[#3b5a78] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
        >
          {copiedInvite ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-[#86efac]" aria-hidden="true" />
              <span>تم النسخ</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>نسخ الرابط</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
