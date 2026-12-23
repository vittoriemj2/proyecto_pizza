// Acá vive TODA la información del menú. Es una "base de datos" simple.
// PRODUCTOS es un objeto con dos listas (arrays): pizzas y bebidas.
// Cada producto es un objeto con sus datos.
//
// Para agregar un producto: copiá una línea, pegala abajo y cambiá los datos.
// Cada "id" tiene que ser único y sin espacios (el carrito lo usa para identificar el producto).
// Las fotos van en img/pizzas/ y img/bebidas/ con el mismo nombre que figura acá.
// Los precios son de ejemplo.

const PRODUCTOS = {
  pizzas: [
    { id: "muzzarella", nombre: "Muzzarella", detalle: "Salsa de tomate, muzzarella y aceitunas", precio: 9000, foto: "img/pizzas/muzzarella.jpg" },
    { id: "napolitana", nombre: "Napolitana", detalle: "Muzzarella, tomate en rodajas y ajo", precio: 11000, foto: "img/pizzas/napolitana.jpg" },
    { id: "fugazzeta", nombre: "Fugazzeta", detalle: "Muzzarella y cebolla", precio: 11500, foto: "img/pizzas/fugazzeta.jpg" },
  ],
  bebidas: [
    { id: "gaseosa", nombre: "Gaseosa 1,5 L", detalle: "Línea cola o lima limón", precio: 3500, foto: "img/bebidas/gaseosa.jpg" },
    { id: "agua", nombre: "Agua 500 ml", detalle: "Con o sin gas", precio: 1500, foto: "img/bebidas/agua.jpg" },
    { id: "cerveza", nombre: "Cerveza 1 L", detalle: "Venta solo a mayores de 18", precio: 4500, foto: "img/bebidas/cerveza.jpg" },
  ],
};