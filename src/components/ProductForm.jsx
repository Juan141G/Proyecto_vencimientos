import React, { useState } from "react";
import axios from "axios";

const ProductForm = () => {
  const [nombre, setNombre] = useState("");
  const [precioOriginal, setPrecioOriginal] = useState("");
  const [fechaVencimiento, setFechaVencimiento] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const producto = {
        nombre,
        precioOriginal: parseFloat(precioOriginal),
        fechaVencimiento
      };

      // URL corregida para que coincida con tu backend
      await axios.post("http://localhost:8080/api/productos", producto);

      alert("✅ Producto creado con éxito");

      // Limpiar formulario
      setNombre("");
      setPrecioOriginal("");
      setFechaVencimiento("");
    } catch (error) {
      console.error("Error al crear el producto:", error);
      alert("❌ No se pudo crear el producto");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Crear Producto</h2>

      <div>
        <label>Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Precio Original:</label>
        <input
          type="number"
          step="0.01"
          value={precioOriginal}
          onChange={(e) => setPrecioOriginal(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Fecha de Vencimiento:</label>
        <input
          type="date"
          value={fechaVencimiento}
          onChange={(e) => setFechaVencimiento(e.target.value)}
          required
        />
      </div>

      <button type="submit">Crear Producto</button>
    </form>
  );
};

export default ProductForm;

