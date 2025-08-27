import React, { useState, useEffect } from "react";
import axios from "axios";

const statusOptions = ["ORDER PLACED", "PROCESSING", "SHIPPED", "DELIVERED"];

const OrderTable = ({ orders }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredOrders, setFilteredOrders] = useState(orders);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(statusOptions[0]);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const matchedOrders = orders.filter((order) => {
      const email = order.customer?.email?.toLowerCase() || "";
      const paymentId = order.payment?.paymentId?.toLowerCase() || "";
      return email.includes(term) || paymentId.includes(term);
    });

    setFilteredOrders(matchedOrders);
  }, [searchTerm, orders]);

  const handleStatusUpdate = async () => {
    if (!selectedOrderId) {
      alert("Please select an order.");
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/orders/${selectedOrderId}/status`, {
        status: selectedStatus,
      });
      alert("Order status updated!");
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <span style={{ marginRight: "8px" }}>Search:</span>
        <input
          type="text"
          placeholder="Search by Email or Payment ID"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            fontSize: "1rem",
            marginRight: "24px",
            padding: "5px",
            width: "240px",
            borderRadius: "6px",
            border: "1px solid #000",
          }}
        />
        <span style={{ marginRight: "8px" }}>Update Status:</span>
        <select
          value={selectedOrderId}
          onChange={(e) => setSelectedOrderId(e.target.value)}
          style={{ marginRight: "8px", padding: "4px", borderRadius: "4px" }}
        >
          <option value="">Select Order</option>
          {filteredOrders.map((order) => (
            <option key={order._id} value={order._id}>
              {order.customer?.name} ({order.payment?.paymentId})
            </option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          style={{ marginRight: "8px", padding: "4px", borderRadius: "4px" }}
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <button
          onClick={handleStatusUpdate}
          style={{
            padding: "7px 10px",
            borderRadius: "4px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Update
        </button>
      </div>

      <table
        style={{
          width: "100%",
          marginTop: "10px",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          fontSize: "14px",
          lineHeight: "1.6",
          border: "1px solid #000",
        }}
      >
        <thead>
          <tr
            style={{
              textAlign: "left",
              padding: "10px",
              borderBottom: "1px solid #e5e7eb",
              backgroundColor: "#d4d4d4ff",
              border: "1px solid #000",
            }}
          >
            <th style={{ padding: "10px", border: "1px solid #000" }}>Customer</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Email</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Phone</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Shipping Address</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Items Ordered</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Final Amount</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Payment Method</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Payment ID</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Payment Status</th>
            <th style={{ padding: "10px", border: "1px solid #000" }}>Placed On</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order._id}>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.customer?.name}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.customer?.email}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.customer?.phone}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                {order.shippingAddress?.address}, {order.shippingAddress?.city},
                {order.shippingAddress?.pincode}
              </td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {order.orderItems?.map((item, idx) => (
                    <li key={idx}>
                      {item.name} - ₹{item.price} × {item.quantity}
                    </li>
                  ))}
                </ul>
              </td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>₹{order.finalAmount}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.payment?.method}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.payment?.paymentId}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>{order.payment?.status}</td>
              <td style={{ padding: "10px", border: "1px solid #000" }}>
                {new Date(order.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default OrderTable;
