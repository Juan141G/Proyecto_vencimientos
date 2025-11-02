import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import ListaProductos from "./pages/ListaProductos";
import React from "react";
import ProductForm from "./components/ProductForm";
import EditarProducto from "./pages/EditarProducto";

function Navigation() {
  const location = useLocation();

  // Mostrar botón solo si NO estamos en la lista principal
  const mostrarBotonVolver = location.pathname !== "/";

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-500 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo o título */}
        <h1 className="text-white font-semibold text-lg tracking-wide">
          Sistema de Vencimientos
        </h1>

        {/* Botón volver */}
        {mostrarBotonVolver && (
          <Link
            to="/"
            className="bg-white text-indigo-600 font-medium px-4 py-2 rounded-lg shadow hover:bg-indigo-100 transition flex items-center gap-2"
          >
            ⬅ Volver
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />

        <Routes>
          {/* Página principal */}
          <Route path="/" element={<ListaProductos />} />

          {/* Crear producto */}
          <Route
            path="/nuevo"
            element={
              <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg mt-6">

                <ProductForm />
              </div>
            }
          />

          {/* Editar producto */}
          <Route
            path="/editar/:id"
            element={
              <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-lg mt-6">
                <h1 className="text-2xl font-semibold text-gray-800 mb-4">
                  ✏️ Editar producto
                </h1>
                <EditarProducto />
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}


