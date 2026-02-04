import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Inventory from "./Inventory";
import Sidebar from "./Sidebar";
import Customer from "./Customers";
import Supplier from "./Suppliers";
import Topbar from "./Topbar";
import Reports from "./Reports";
import AddProduct from "./AddProduct";
import BulkUploadInventory from "./BulkUploadInventory";
import EditProduct from "./pages/EditProduct";
import Billing from "./pages/Billing";
import "./thermal.css";



import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* ================= DASHBOARD ================= */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["admin", "staff"]}>
              <LayoutWrapper showTopbar>
                <Dashboard />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* ================= INVENTORY ================= */}
        <Route
          path="/inventory"
          element={
            <ProtectedRoute roles={["admin", "staff"]}>
              <LayoutWrapper>
                <Inventory />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory/add"
          element={
            <ProtectedRoute roles={["admin"]}>
              <LayoutWrapper>
                <AddProduct />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory/edit/:id"
          element={
            <ProtectedRoute roles={["admin"]}>
              <LayoutWrapper>
                <EditProduct />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory/bulk-upload"
          element={
            <ProtectedRoute roles={["admin"]}>
              <LayoutWrapper>
                <BulkUploadInventory />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* ================= BILLING ================= */}
        <Route
          path="/billing"
          element={
            <ProtectedRoute roles={["admin", "staff"]}>
              <LayoutWrapper>
                <Billing />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* ================= CUSTOMERS ================= */}
        <Route
          path="/customers"
          element={
            <ProtectedRoute roles={["admin", "staff"]}>
              <LayoutWrapper>
                <Customer />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* ================= SUPPLIERS ================= */}
        <Route
          path="/suppliers"
          element={
            <ProtectedRoute roles={["admin"]}>
              <LayoutWrapper>
                <Supplier />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* ================= REPORTS ================= */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute roles={["admin"]}>
              <LayoutWrapper>
                <Reports />
              </LayoutWrapper>
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

/* ================= LAYOUT ================= */
function LayoutWrapper({ children, showTopbar = false }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <div className="ml-64 min-h-screen flex flex-col">
        {showTopbar && <Topbar />}

        <div className={`flex-1 p-6 ${showTopbar ? "mt-16" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default App;
