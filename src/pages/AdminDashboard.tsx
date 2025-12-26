import { useEffect, useState } from "react";

interface Order {
  id: number;
  total_price: number;
  status: string;
  created_at: string;
}

const AdminDashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = async () => {
    const res = await fetch("/api/admin/orders");
    const data = await res.json();
    console.log("Admin Orders:", data);
    if (data.success) setOrders(data.orders);
  };

  const updateStatus = async (orderId: number, status: string) => {
    await fetch(`/api/admin/orders/${orderId}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Orders Dashboard</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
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
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>₹{o.total_price}</td>
                <td>{o.status}</td>
                <td>
                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateStatus(o.id, e.target.value)
                    }
                  >
                    <option>PLACED</option>
                    <option>SHIPPED</option>
                    <option>OUT_FOR_DELIVERY</option>
                    <option>DELIVERED</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
