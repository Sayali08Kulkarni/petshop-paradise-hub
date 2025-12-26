
export default function Checkout() {
  return (
    <div>
      <h2>Checkout Process</h2>
      <ol>
        <li>Guest Checkout / Login</li>
        <li>Shipping Info</li>
        <li>Payment Info</li>
        <li>Order Review</li>
      </ol>
    </div>
  );
  
}

const handlePlaceOrder = async () => {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: cartItems,
      total: totalAmount
    })
  });

  const data = await res.json();
  navigate(`/payment/${data.orderId}`);
};
