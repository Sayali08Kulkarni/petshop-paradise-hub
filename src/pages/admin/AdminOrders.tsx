import { useEffect, useState } from "react";

type Order = {
  id: number;
  total_price: string;
  status: string;
};

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  // Fetch all orders
  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5001/api/admin/orders");
    const data = await res.json();
    setOrders(data.orders || []);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Change order status
  const updateStatus = async (orderId: number, status: string) => {
    // Update UI immediately
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status } : o
      )
    );

    // Update backend
    await fetch(
      `http://localhost:5001/api/admin/orders/${orderId}/status`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Orders Dashboard</h2>

      <table border={1} cellPadding={10} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>₹{order.total_price}</td>
              <td>{order.status}</td>

              <td>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateStatus(order.id, e.target.value)
                  }
                >
                  <option value="PLACED">PLACED</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="OUT_FOR_DELIVERY">
                    OUT_FOR_DELIVERY
                  </option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;
