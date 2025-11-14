import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderForm = ({ fetchOrders, editOrder, setEditOrder }) => {
  const URL = "http://localhost:8080/orderservice";

  const [id, setId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (editOrder) {
      setId(editOrder.id);
      setCustomerName(editOrder.customerName);
      setProduct(editOrder.product);
      setQuantity(editOrder.quantity);
      setUnitPrice(editOrder.unitPrice);
      setStatus(editOrder.status);
    } else {
      resetForm();
    }
  }, [editOrder]);

  const resetForm = () => {
    setId("");
    setCustomerName("");
    setProduct("");
    setQuantity("");
    setUnitPrice("");
    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      id,
      customerName,
      product,
      quantity,
      unitPrice,
      status,
    };

    try {
      if (editOrder) {
        await axios.put(`${URL}/${id}`, order);
      } else {
        await axios.post(URL, order);
      }

      fetchOrders();
      setEditOrder(null);
      resetForm();
    } catch (error) {
      console.error("Error while saving order:", error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editOrder ? "Edit Order" : "Add Order"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Order ID"
          required
          disabled={!!editOrder}
        />
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer Name"
          required
        />
        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Product Name"
          required
        />
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity"
          required
        />
        <input
          type="number"
          step="0.01"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          placeholder="Unit Price"
          required
        />
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Order Status"
          required
        />
        <button type="submit">
          {editOrder ? "Update Order" : "Add Order"}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
