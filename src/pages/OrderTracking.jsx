import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const OrderTracking = () => {
  const { orderId } = useParams();
  const [tracking, setTracking] = useState([]);

  useEffect(() => {
    fetch(`/api/orders/${orderId}/tracking`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTracking(data.tracking);
        }
      });
  }, [orderId]);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">
        Order Tracking #{orderId}
      </h2>

      <ul className="space-y-4">
        {tracking.map((t, index) => (
          <li
            key={index}
            className="border-l-4 border-green-500 pl-4"
          >
            <p className="font-semibold">{t.status}</p>
            <p className="text-sm text-gray-600">{t.description}</p>
            <p className="text-xs text-gray-400">
              {new Date(t.created_at).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderTracking;
