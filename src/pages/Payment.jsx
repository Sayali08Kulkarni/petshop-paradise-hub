const payNow = async () => {
  const res = await fetch(`/api/payment/create/${orderId}`);
  const data = await res.json();

  const options = {
    key: "RAZORPAY_KEY",
    amount: data.amount,
    order_id: data.razorpayOrderId,
    handler: async function (response) {
      await fetch("/api/payment/verify", {
        method: "POST",
        body: JSON.stringify({
          orderId,
          paymentId: response.razorpay_payment_id
        })
      });
      navigate(`/order-success/${orderId}`);
    }
  };

  new window.Razorpay(options).open();
};
