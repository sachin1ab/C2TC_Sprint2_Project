import React, { useEffect, useState } from "react";
import axios from "axios";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";
import "./App.css";

const App = () => {
  const URL = "http://localhost:8080/orderservice";
  const [orders, setOrders] = useState([]);
  const [editOrder, setEditOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(URL);
      setOrders(res.data);
    } catch (error) {
      console.error("Error while fetching orders:", error);
    }
  };

  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "10px 0" }}>
        Order Management System
      </h1>
      <OrderForm
        fetchOrders={fetchOrders}
        editOrder={editOrder}
        setEditOrder={setEditOrder}
      />
      <OrderList
        orders={orders}
        fetchOrders={fetchOrders}
        setEditOrder={setEditOrder}
      />
    </div>
  );
};

export default App;
