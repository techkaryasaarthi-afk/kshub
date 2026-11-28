import Razorpay from 'razorpay';

export const razorpayKeyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_51O9xKshub2026';
export const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_kshub_enterprise_2026';
export const razorpayWebhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';

export const isRazorpayLive = razorpayKeyId.startsWith('rzp_live_');
export const isRazorpayTest = razorpayKeyId.startsWith('rzp_test_');

export const razorpay = new Razorpay({
  key_id: razorpayKeyId,
  key_secret: razorpayKeySecret,
});

