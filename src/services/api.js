// src/services/api.js
const API_URL = "http://localhost:8080"; // URL backend Spring Boot

export async function getProductos() {
  const response = await fetch(`${API_URL}/productos`);
  if (!response.ok) {
    throw new Error("Error al obtener productos");
  }
  return response.json();
}

export async function aplicarDescuento(idProducto) {
  const response = await fetch(`${API_URL}/descuentos/manual/${idProducto}`, {
    method: "POST",
  });
  if (!response.ok) {
    throw new Error("Error al aplicar descuento");
  }
  return response.json();
}
