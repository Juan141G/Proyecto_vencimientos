import Swal from "sweetalert2";
import axios from "axios";
import { useState, useEffect } from "react";

export default function AlertasVencimiento({ manual = false, className = "" }) {
  const [hayVencimientos, setHayVencimientos] = useState(false);
  const [cantidadVencimientos, setCantidadVencimientos] = useState(0);

  // 🔍 Función que obtiene productos próximos a vencer
  const obtenerVencimientos = async (mostrarPopup = false) => {
    try {
      const res = await axios.get("http://localhost:8080/api/productos");

      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);

      const proximosAVencer = res.data.filter((p) => {
        const fecha = new Date(p.fechaVencimiento);
        fecha.setHours(0, 0, 0, 0);
        const diffDias = Math.floor((fecha - hoy) / (1000 * 60 * 60 * 24));
        return diffDias >= 0 && diffDias <= 3;
      });

      setCantidadVencimientos(proximosAVencer.length);
      setHayVencimientos(proximosAVencer.length > 0);

      if (mostrarPopup) {
        if (proximosAVencer.length > 0) {
          Swal.fire({
            title: "⚠ Productos próximos a vencer",
            html: proximosAVencer
              .map(
                (p) =>
                  `<b>${p.nombre}</b> vence el ${new Date(
                    p.fechaVencimiento
                  ).toLocaleDateString()}`
              )
              .join("<br>"),
            icon: "warning",
            confirmButtonText: "Entendido",
          });
        } else {
          Swal.fire("✅ No hay productos próximos a vencer");
        }
      }
    } catch (error) {
      console.error("❌ Error cargando productos", error);
      if (mostrarPopup)
        Swal.fire("Error", "No se pudieron cargar los productos", "error");
    }
  };

  // ⚡ Ejecutar automáticamente cada 60 segundos
  useEffect(() => {
    obtenerVencimientos(false); // Primera carga sin mostrar alerta

    const intervalo = setInterval(() => {
      obtenerVencimientos(false); // Actualiza cada minuto sin popup
    }, 60000);

    return () => clearInterval(intervalo); // Limpia el intervalo al desmontar
  }, []);

  // 🎨 Color dinámico del botón
  const colorBoton = hayVencimientos
    ? "bg-red-500 hover:bg-red-600 text-white animate-pulse"
    : "bg-yellow-400 hover:bg-yellow-500 text-gray-800";

  return (
    manual && (
      <button
        onClick={() => obtenerVencimientos(true)}
        className={`${colorBoton} font-semibold px-4 py-2 rounded-lg shadow transition ${className}`}
      >
        {hayVencimientos
          ? `🚨 ${cantidadVencimientos} por vencer`
          : "📢 Próximos a vencer"}
      </button>
    )
  );
}






