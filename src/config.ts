export const SUBSCRIPTION_CONFIG = {
  channelName: 'حصريات VIP',
  price: '5$',
  priceDetail: '5$ (أو ما يعادلها بالعملات الرقمية)',
  planLabel: 'اشتراك شهري',
  accessLabel: 'دخول فوري وتلقائي عبر رابط الدعوة بعد التأكيد',
  network: 'TON',
  wallet: 'UQC2h_MWiiDt4gs8eq1EIb5Rsgz7WGH8zF4pQindr59e2Iiq',
  inviteLink: 'https://t.me/+ojXcIoKF_IlmOTQ0',
  adminUsername: 'Fhbczff',
} as const;

export function buildReceiptMessage(senderInfo: string): string {
  const cleanedInfo = senderInfo.trim();
  const lines = [
    `مرحباً، أريد تأكيد اشتراكي في قناة (${SUBSCRIPTION_CONFIG.channelName})`,
    `الباقة: ${SUBSCRIPTION_CONFIG.planLabel} (${SUBSCRIPTION_CONFIG.price})`,
    `الشبكة: ${SUBSCRIPTION_CONFIG.network}`,
    `المحفظة: ${SUBSCRIPTION_CONFIG.wallet}`,
  ];

  if (cleanedInfo) {
    lines.push(`بيانات التحويل / TXID: ${cleanedInfo}`);
  }

  lines.push('سأرفق صورة الإيصال الآن لتفعيل عضويتي.');
  return lines.join('\n');
}

export function buildTelegramReceiptUrl(senderInfo: string): string {
  const msg = encodeURIComponent(buildReceiptMessage(senderInfo));
  const user = SUBSCRIPTION_CONFIG.adminUsername.replace(/^@/, '').trim();
  return `https://t.me/${user}?text=${msg}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe clipboard policies
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
