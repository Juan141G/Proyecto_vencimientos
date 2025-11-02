import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function CrearProducto() {
  const navigate = useNavigate();
  const [producto, setProducto] = useState({
    nombre: "",
    precioOriginal: "",
    fechaVencimiento: "",
  });

  const handleChange = (e) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!producto.nombre || !producto.precioOriginal || !producto.fechaVencimiento) {
      Swal.fire("Campos incompletos", "Por favor completa todos los campos.", "warning");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/productos", producto);
      Swal.fire("✅ Producto creado", "El producto se agregó exitosamente.", "success");
      navigate("/");
    } catch (error) {
      console.error(error);
      Swal.fire("❌ Error", "No se pudo crear el producto.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <div className="flex justify-between items-center bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 py-4 rounded-xl shadow-md">
          <h1 className="text-xl font-semibold tracking-wide">
             🛒 Crear nuevo producto
          </h1>

        </div>
      </div>

      {/* Formulario */}
      <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nombre */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Nombre del producto
            </label>
            <input
              type="text"
              name="nombre"
              value={producto.nombre}
              onChange={handleChange}
              placeholder="Ej. Yogurt natural"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />
          </div>

          {/* Precio */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Precio Original
            </label>
            <input
              type="number"
              name="precioOriginal"
              value={producto.precioOriginal}
              onChange={handleChange}
              placeholder="Ej. 2500"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Fecha de Vencimiento
            </label>
            <input
              type="date"
              name="fechaVencimiento"
              value={producto.fechaVencimiento}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />
          </div>

          {/* Botón */}
          <div className="pt-4 text-center">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition transform hover:scale-[1.02]"
            >
              💾 Crear Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
