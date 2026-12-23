// El carrito es un Map: una "libreta" donde cada producto se busca por su id.
// Guarda: id -> { producto, cantidad }. Como el id es único, nunca hay filas repetidas.
const carrito = new Map();

// Convierte 9000 en "$ 9.000" (formato argentino)
const pesos = (n) => "$ " + n.toLocaleString("es-AR");

// PARTE 1: dibujar las tarjetas.
// Recorre pizzas y bebidas, y por cada producto crea una tarjeta en su contenedor.
for (const [categoria, lista] of Object.entries(PRODUCTOS)) {
  const contenedor = document.getElementById(categoria); // "pizzas" o "bebidas"
  const icono = categoria === "pizzas" ? "🍕" : "🥤";

  lista.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="foto"><span>${icono}</span><img src="${p.foto}" alt="${p.nombre}"></div>
      <div class="info">
        <h3>${p.nombre}</h3>
        <p>${p.detalle}</p>
        <div class="fila"><strong>${pesos(p.precio)}</strong><button class="btn" type="button">Agregar</button></div>
      </div>`;

    // Si la foto no existe todavía, se borra la imagen y queda el ícono
    const img = card.querySelector("img");
    img.addEventListener("error", () => img.remove());

    // Al hacer click en "Agregar", suma 1 de ese producto
    card.querySelector("button").addEventListener("click", () => cambiar(p, 1));

    contenedor.append(card);
  });
}

// PARTE 2: sumar o restar. delta es +1 o -1.
function cambiar(producto, delta) {
  // Cantidad actual (0 si todavía no estaba) más el cambio
  const cantidad = (carrito.get(producto.id)?.cantidad ?? 0) + delta;

  if (cantidad > 0) carrito.set(producto.id, { producto, cantidad });
  else carrito.delete(producto.id); // si llega a 0, sale del carrito

  mostrarCarrito();
}

// PARTE 3: dibujar el carrito completo cada vez que algo cambia.
function mostrarCarrito() {
  const items = document.getElementById("items");
  items.innerHTML = carrito.size ? "" : "<li>Todavía no agregaste nada.</li>";

  let total = 0;
  let unidades = 0;

  carrito.forEach(({ producto, cantidad }) => {
    total += producto.precio * cantidad;
    unidades += cantidad;

    const li = document.createElement("li");
    li.innerHTML = `<span>${producto.nombre}</span>
      <span class="cantidad"><button type="button" aria-label="Quitar uno">−</button>${cantidad}<button type="button" aria-label="Sumar uno">+</button></span>`;

    const [menos, mas] = li.querySelectorAll("button");
    menos.addEventListener("click", () => cambiar(producto, -1));
    mas.addEventListener("click", () => cambiar(producto, 1));

    items.append(li);
  });

  document.getElementById("badge").textContent = unidades;
  document.getElementById("total").textContent = pesos(total);
}

// Se ejecuta una vez al cargar, para mostrar "Todavía no agregaste nada."
mostrarCarrito();