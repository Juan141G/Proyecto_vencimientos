// src/pages/ListaProductos.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function ListaProductos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/productos")
      .then(res => setProductos(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista de Productos</h1>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio Original</th>
            <th>Fecha Vencimiento</th>
            <th>Descuento Aplicado</th>
            <th>Precio con Descuento</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.precioOriginal}</td>
              <td>{p.fechaVencimiento}</td>
              <td>{p.descuentoAplicado ? "Sí" : "No"}</td>
              <td>{p.precioConDescuento || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
