const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

export function ensureRazorpayLoaded(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Razorpay checkout is only available in the browser.'));
  }

  if ((window as any).Razorpay) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const timeoutMs = 10000;

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_SCRIPT_URL}"]`
    );

    const checkInterval = window.setInterval(() => {
      if ((window as any).Razorpay) {
        window.clearInterval(checkInterval);
        resolve();
      } else if (Date.now() - startTime > timeoutMs) {
        window.clearInterval(checkInterval);
        reject(new Error('RAZORPAY_LOAD_FAILED'));
      }
    }, 100);

    if (!existing) {
      const script = document.createElement('script');
      script.src = RAZORPAY_SCRIPT_URL;
      script.async = true;
      script.onerror = () => {
        window.clearInterval(checkInterval);
        reject(new Error('RAZORPAY_LOAD_FAILED'));
      };
      document.body.appendChild(script);
    }
  });
}

export function getPaymentErrorMessage(error: any): string {
  if (error?.message === 'RAZORPAY_LOAD_FAILED') {
    return 'Could not load Razorpay checkout. Please disable ad blockers or check your internet connection.';
  }
  if (error?.message === 'MISSING_RAZORPAY_KEY') {
    return 'Payment gateway key is missing. Please contact temple support.';
  }

  const serverMessage = error?.response?.data?.error;
  if (typeof serverMessage === 'string' && serverMessage.trim()) {
    return serverMessage;
  }

  const status = error?.response?.status;
  if (status === 429) {
    return 'The payment server is temporarily busy. Please try again in a few moments.';
  }

  if (error?.code === 'ECONNABORTED' || error?.message === 'Network Error') {
    return 'Unable to reach the payment server right now. Please check your connection or try again shortly.';
  }

  return 'Failed to initiate payment. Please try again.';
}
