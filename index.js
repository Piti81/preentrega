async function obtenerProductos() {
  try {
    const response = await fetch("https://fakestoreapi.com/products", {
      method: "GET"
    });
    const data = await response.json();
    console.log("Productos:", data);
  } catch (error) {
    console.error(error);
  }
}

async function obtenerProducto(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "GET"
    });
    const data = await response.json();
    console.log(`Producto ${id}:`, data);
  } catch (error) {
    console.error(error);
  }
}

async function agregarProducto(producto) {
  try {
    const response = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"  
      },
      body: JSON.stringify(producto)
    });
    const data = await response.json();
    console.log("Producto agregado:", data);
  } catch (error) {
    console.error(error);
  }
}

async function eliminarProducto(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE"
    });
    const data = await response.json();
    console.log("Producto eliminado:", data);
  } catch (error) {
    console.error(error);
  }
}

// Función para cada argumento y llamar a las funcion adecuada

async function main() {
  const [,, method, resource, ...params] = process.argv;

  if (!method || !resource) {
    console.log("Uso: npm run start <METHOD> <RESOURCE> [PARAMS...]");
    return;
  }

  switch (method.toUpperCase()) {
    case 'GET':
      if (resource === 'products' && params.length === 0) {
        await obtenerProductos();
      } else if (resource.startsWith('products/')) {
        const id = resource.split('/')[1];
        if (!id) {
          console.log("Debes indicar un id válido.");
          return;
        }
        await obtenerProducto(id);
      } else {
        console.log("Comando GET no reconocido.");
      }
      break;

    case 'POST':
      if (resource === 'products' && params.length >= 3) {
        const [title, price, category] = params;
        if (isNaN(Number(price))) {
          console.log("El precio debe ser un número.");
          return;
        }
        await agregarProducto({
          title,
          price: Number(price),
          category,
          description: "Producto agregado desde CLI",
          image: "https://i.pravatar.cc"
        });
      } else {
        console.log("Comando POST no reconocido o faltan parámetros.");
      }
      break;

    case 'DELETE':
      if (resource.startsWith('products/')) {
        const id = resource.split('/')[1];
        if (!id) {
          console.log("Debes indicar un id válido.");
          return;
        }
        await eliminarProducto(id);
      } else {
        console.log("Comando DELETE no reconocido.");
      }
      break;

    default:
      console.log(`Método HTTP '${method}' no soportado.`);
  }
}


main();
 