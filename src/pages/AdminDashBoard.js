import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaGear,
  FaArrowRightFromBracket,
  FaClipboardCheck,
  FaBox,
} from "react-icons/fa6";
import api from "../utils/api";
import OrderTable from "../components/OrderTable";
import ProductTable  from "../components/ProductTable";
import { toast } from "react-toastify"; 

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [selectedTab, setSelectedTab] = useState("orders");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await api.get("/admin/orders");
      setOrders(res.data);
    } catch (err) {
      toast.error("Error loading orders.");
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const menuItems = [
    { path: "orders", icon: <FaClipboardCheck />, label: "Orders" },
    { path: "products", icon: <FaBox />, label: "Products" },
    { path: "settings", icon: <FaGear />, label: "Settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("is_admin_logged_in");
    navigate("/");
  };

  return (
    <div style={{ display: "flex" }}>
      <div
        style={{
          backgroundColor: "#1f2937",
          color: "#ffffff",
          height: "100vh",
          width: isSidebarOpen ? "240px" : "50px",
          transition: "width 0.3s ease",
          position: "sticky",
          top: 0,
          padding: "1rem 0.5rem",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", marginBottom: "1rem" }}>
          <button
            onClick={toggleSidebar}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "1rem",
              cursor: "pointer",
              paddingLeft: "5px",
              paddingTop: "10px",
            }}
          >
            <FaBars />
          </button>
          {isSidebarOpen && (
            <h2 style={{ marginLeft: "10px" }}>Quantum Admin</h2>
          )}
        </div>

        <nav
          style={{
            display: isSidebarOpen ? "flex" : "grid",
            flexDirection: isSidebarOpen ? "column" : "row",
            justifyContent: isSidebarOpen ? "flex-start" : "center",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
            padding: isSidebarOpen ? "0" : "10px",
          }}
        >
          {menuItems.map(({ path, icon, label }) => (
            <button
              key={path}
              onClick={() => setSelectedTab(path)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: isSidebarOpen ? "1rem" : "0",
                color: selectedTab === path ? "white" : "#d1d5db",
                backgroundColor:
                  selectedTab === path ? "#2563eb" : "transparent",
                padding: isSidebarOpen ? "0.5rem" : "10px",
                borderRadius: "0.5rem",
                justifyContent: isSidebarOpen ? "flex-start" : "center",
                border: "none",
                cursor: "pointer",
                width: isSidebarOpen ? "100%" : "40px",
                height: "40px",
              }}
              title={!isSidebarOpen ? label : undefined}
            >
              <div style={{ fontSize: "1.25rem" }}>{icon}</div>
              {isSidebarOpen && (
                <span style={{ fontSize: "1rem", fontWeight: 500 }}>
                  {label}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: "auto" }}>
          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "1rem",
              cursor: "pointer",
              width: "100%",
              paddingBottom: "2rem",
              gap: "5px",
            }}
          >
            <div style={{ fontSize: "1.25rem", paddingLeft: "10px" }}>
              <FaArrowRightFromBracket />
            </div>
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      <div
        style={{
          padding: "30px",
          backgroundColor: "#f9fafb",
          minHeight: "100vh",
          flex: 1,
        }}
      >
        {selectedTab === "orders" && (
          <div>
            <h2>Orders</h2>
            <div>
            <OrderTable orders={orders} />
            </div>
          </div>
        )}

        {selectedTab === "products" && (
          <div>
            <h2>Products</h2>
            <ProductTable />
          </div>
        )}

        {selectedTab === "settings" && (
          <div style={{ fontSize: "1.2rem", color: "#374151" }}>
            Settings page is under development.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
