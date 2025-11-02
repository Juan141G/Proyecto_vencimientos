import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [producto, setProducto] = useState({
    nombre: "",
    precioOriginal: "",
    fechaVencimiento: "",
    descuentoAplicado: false,
    precioConDescuento: "",
  });

  const [modal, setModal] = useState({ visible: false, mensaje: "", tipo: "" });

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/productos/${id}`)
      .then((res) => setProducto(res.data))
      .catch((err) => {
        console.error(err);
        mostrarModal("❌ No se pudo cargar el producto", "error");
      });
  }, [id]);

  const mostrarModal = (mensaje, tipo) => {
    setModal({ visible: true, mensaje, tipo });
    setTimeout(() => setModal({ visible: false, mensaje: "", tipo: "" }), 2000);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "descuentoAplicado") {
      if (checked) {
        const precioDescuento = (producto.precioOriginal * 0.7).toFixed(2);
        setProducto({
          ...producto,
          descuentoAplicado: true,
          precioConDescuento: precioDescuento,
        });
      } else {
        setProducto({
          ...producto,
          descuentoAplicado: false,
          precioConDescuento: "",
        });
      }
    } else {
      setProducto({
        ...producto,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/api/productos/${id}`, producto);
      mostrarModal("✅ Producto actualizado correctamente", "success");
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error(error);
      mostrarModal("❌ No se pudo actualizar el producto", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-8">


        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Nombre del producto
            </label>
            <input
              type="text"
              name="nombre"
              value={producto.nombre}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Precio Original
            </label>
            <input
              type="number"
              name="precioOriginal"
              value={producto.precioOriginal}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Fecha de Vencimiento
            </label>
            <input
              type="date"
              name="fechaVencimiento"
              value={producto.fechaVencimiento}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="descuentoAplicado"
              checked={producto.descuentoAplicado}
              onChange={handleChange}
              className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label className="text-gray-700 font-medium">
              Aplicar descuento (30%)
            </label>
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Precio con Descuento
            </label>
            <input
              type="number"
              name="precioConDescuento"
              value={producto.precioConDescuento || ""}
              readOnly
              className="w-full border border-gray-300 bg-gray-100 rounded-lg px-4 py-2 cursor-not-allowed"
            />
          </div>

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-5 py-2 rounded-lg transition"
            >
              ↩ Cancelar
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition"
            >
              💾 Guardar Cambios
            </button>
          </div>
        </form>
      </div>

      {modal.visible && (
        <div
          className={`fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg text-white transition ${
            modal.tipo === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {modal.mensaje}
        </div>
      )}
    </div>
  );
}
