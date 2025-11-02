import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AlertasVencimiento from "../components/AlertasVencimiento";

export default function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const navigate = useNavigate();

  // Cargar productos
  const fetchProductos = () => {
    axios
      .get("http://localhost:8080/api/productos")
      .then((res) => setProductos(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  // Eliminar producto
  const eliminarProducto = async (id, nombre) => {
    const resultado = await Swal.fire({
      title: `¿Eliminar "${nombre}"?`,
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e02424",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (resultado.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8080/api/productos/${id}`);
        setProductos(productos.filter((p) => p.id !== id));
        Swal.fire("Eliminado", "El producto ha sido eliminado", "success");
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "No se pudo eliminar el producto", "error");
      }
    }
  };

  // Navegación
  const editarProducto = (id) => navigate(`/editar/${id}`);
  const agregarProducto = () => navigate("/nuevo");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-10">
      {/* Alerta automática */}
      <AlertasVencimiento />

      {/* Encabezado principal */}
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4 flex items-center gap-3">
          <span role="img" aria-label="list">🧾</span> Lista de Productos
        </h1>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={agregarProducto}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg transition transform hover:scale-[1.03]"
          >
            ➕ Agregar Producto
          </button>

          <AlertasVencimiento manual={true} />
        </div>
      </div>

      {/* Contenedor tabla */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <table className="min-w-full border-collapse">
          <thead className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white">
            <tr>
              {[
                "Nombre",
                "Precio Original",
                "Fecha Vencimiento",
                "Descuento",
                "Precio Final",
                "Acciones",
              ].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {productos.map((p, index) => (
              <tr
                key={p.id}
                className={`transition hover:bg-blue-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50"
                }`}
              >
                <td className="px-6 py-4 font-medium text-gray-800">{p.nombre}</td>
                <td className="px-6 py-4 text-gray-700">${p.precioOriginal}</td>
                <td className="px-6 py-4 text-gray-700">{p.fechaVencimiento}</td>
                <td className="px-6 py-4">
                  {p.descuentoAplicado ? (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                      Sí ✅
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
                      No ❌
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {p.precioConDescuento ? `$${p.precioConDescuento}` : "-"}
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => editarProducto(p.id)}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition"
                  >
                    ✏ Editar
                  </button>
                  <button
                    onClick={() => eliminarProducto(p.id, p.nombre)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition"
                  >
                    🗑 Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {productos.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-lg">
            No hay productos disponibles
          </div>
        )}
      </div>
    </div>
  );
}




