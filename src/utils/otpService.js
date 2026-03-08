/**
 * OTP Service using EmailJS (npm package)
 * Sends real OTP codes to user's email for registration verification
 */
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_lunstpe';
const EMAILJS_TEMPLATE_ID = 'template_pnb4p4k';
const EMAILJS_PUBLIC_KEY = 'RDZUFJRf5BUYlL0zI';

// Initialize EmailJS once
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

// Store OTP state
let currentOTP = {
    code: null,
    email: null,
    expiresAt: null,
};

/**
 * Generate a random 6-digit OTP code
 */
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Send OTP to the given email
 * @param {string} toEmail - Recipient email
 * @param {string} toName - Recipient name
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function sendOTP(toEmail, toName) {
    const otpCode = generateOTP();

    // Store OTP with 5-minute expiry
    currentOTP = {
        code: otpCode,
        email: toEmail,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    };

    try {
        const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            passcode: otpCode,
            email: toEmail,
            to_name: toName || 'Bạn',
        });

        console.log('EmailJS Success:', result);
        return { success: true, message: 'Mã OTP đã được gửi đến email của bạn!' };
    } catch (error) {
        console.error('EmailJS Error:', error);
        const errMsg = typeof error === 'object' ? (error.text || error.message || JSON.stringify(error)) : String(error);
        return { success: false, message: `Lỗi gửi email: ${errMsg}` };
    }
}

/**
 * Verify OTP code entered by user
 * @param {string} inputCode - Code entered by user
 * @param {string} email - Email to verify against
 * @returns {{valid: boolean, message: string}}
 */
export function verifyOTP(inputCode, email) {
    if (!currentOTP.code) {
        return { valid: false, message: 'Chưa có mã OTP nào được gửi.' };
    }

    if (currentOTP.email !== email) {
        return { valid: false, message: 'Email không khớp với mã OTP đã gửi.' };
    }

    if (Date.now() > currentOTP.expiresAt) {
        currentOTP = { code: null, email: null, expiresAt: null };
        return { valid: false, message: 'Mã OTP đã hết hạn. Vui lòng gửi lại!' };
    }

    if (inputCode !== currentOTP.code) {
        return { valid: false, message: 'Mã OTP không đúng. Vui lòng kiểm tra lại!' };
    }

    // OTP is valid — clear it
    currentOTP = { code: null, email: null, expiresAt: null };
    return { valid: true, message: 'Xác thực thành công!' };
}

/**
 * Clear current OTP state
 */
export function clearOTP() {
    currentOTP = { code: null, email: null, expiresAt: null };
}
