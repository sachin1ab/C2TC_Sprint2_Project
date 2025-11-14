import React from "react";
import axios from "axios";

const OrderList = ({ orders, fetchOrders, setEditOrder }) => {
  const URL = "http://localhost:8080/orderservice";

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${URL}/${id}`);
      fetchOrders();
    } catch (error) {
      console.error("Error while deleting order:", error);
    }
  };

  // Utility to format LocalDateTime whether it's string or object
  const formatOrderDate = (dateArray) => {
  if (!Array.isArray(dateArray)) return "N/A";

  const [year, month, day] = dateArray;

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};


  return (
    <div className="admin-list-container">
      <h2>Order Records</h2>
      {orders.length === 0 ? (
        <p className="no-data">No orders available!</p>
      ) : (
        <div className="admin-grid">
          {orders.map((order) => (
            <div key={order.id} className="admin-card">

              <div className="admin-details">
                <h3>{order.customerName}</h3>
                <p><strong>ID:</strong> {order.id}</p>
                <p><strong>Product:</strong> {order.product}</p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
                <p><strong>Unit Price:</strong> ₹{order.unitPrice}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Order Date:</strong> {formatOrderDate(order.orderDate)}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditOrder(order)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(order.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
