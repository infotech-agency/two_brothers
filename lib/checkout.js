export function openCheckout(order, customer) {
  if (!window.Razorpay) throw new Error('Payment form did not load. Refresh and try again.');
  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: order.razorpayKeyId,
      order_id: order.razorpayOrderId,
      amount: order.amount,
      currency: order.currency,
      name: '2 Brother Kitchen Solution',
      prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      theme: { color: '#FF2A00' },
      handler: ({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) =>
        resolve({ razorpay_order_id, razorpay_payment_id, razorpay_signature }),
      modal: { ondismiss: () => resolve(null) }
    });
    try { checkout.open(); } catch (error) { reject(error); }
  });
}
