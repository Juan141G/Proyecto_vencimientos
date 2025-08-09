import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import ListaProductos from "./pages/ListaProductos";
import React from "react";
import ProductForm from "./components/ProductForm";

function Navigation() {
  const location = useLocation();

  return (
    <nav style={{ padding: "10px", background: "#eee", display: "flex", gap: "15px" }}>
      {location.pathname !== "/" && <Link to="/">Lista de Productos</Link>}
      {location.pathname !== "/nuevo" && <Link to="/nuevo">Agregar Producto</Link>}
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navigation />

      <Routes>
        <Route path="/" element={<ListaProductos />} />
        <Route
          path="/nuevo"
          element={
            <div style={{ padding: "20px" }}>
              <h1>Gestión de Productos</h1>
              <ProductForm />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}


