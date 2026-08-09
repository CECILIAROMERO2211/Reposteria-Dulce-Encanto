/**
 * @file script.js
 * @brief Lógica interactiva de la interfaz Dulce Encanto.
 *
 * @details
 * Controla productos, imágenes, filtros, búsqueda, ordenamiento,
 * carrito, altas de productos, modales y resumen de ventas.
 *
 * @author Cecilia Romero Granados
 * @date 2026
 * @version 1.0
 */


/**
 * @brief Genera una dirección de imagen según la categoría.
 *
 * @param {string} categoria Categoría del producto.
 * @param {number} numero Número utilizado por LoremFlickr para variar la imagen.
 * @return {string} URL completa de la imagen.
 *
 * @par Glosario de imagen()
 * - function: declara una función.
 * - parametro: dato recibido por una función.
 * - const: variable cuyo enlace no será reasignado.
 * - objeto: conjunto de pares clave-valor.
 * - template literal: cadena entre acentos invertidos que admite ${}.
 * - return: devuelve el resultado de la función.
 */
function imagen(categoria, numero) {

    /* Crea un objeto que relaciona cada categoría con palabras de búsqueda. */
    const keywords = {

        /* Palabras usadas para imágenes de pasteles. */
        Pasteles: "cake,dessert,bakery",

        /* Palabras usadas para gelatinas. */
        Gelatinas: "jelly,dessert",

        /* Palabras usadas para cupcakes. */
        Cupcakes: "cupcake,dessert",

        /* Palabras usadas para pancakes. */
        Pancakes: "pancakes,dessert"
    };

    /*
     * Construye y devuelve una URL.
     * ${keywords[categoria]} obtiene las palabras correspondientes.
     * ${numero} agrega un identificador para variar la fotografía.
     */
    return `https://loremflickr.com/900/700/${keywords[categoria]}?lock=${numero}`;
}


/**
 * @brief Catálogo general de 50 productos.
 *
 * @details
 * Cada objeto contiene id, nombre, categoría, precio, descripción,
 * imagen y etiqueta.
 *
 * @par Glosario del arreglo productos
 * - let: declara una variable reasignable.
 * - arreglo/array: colección ordenada de elementos.
 * - objeto: agrupación de propiedades.
 * - id: identificador único.
 * - propiedad: dato asociado a una clave dentro de un objeto.
 */
let productos = [
    {id:1,nombre:"Pastel Chocolate Imperial",categoria:"Pasteles",precio:520,descripcion:"Chocolate intenso, ganache artesanal y frutos rojos.",imagen:imagen("Pasteles",1),etiqueta:"BEST SELLER"},
    {id:2,nombre:"Pastel Red Velvet",categoria:"Pasteles",precio:560,descripcion:"Bizcocho aterciopelado con delicado betún de queso crema.",imagen:imagen("Pasteles",2),etiqueta:"FAVORITO"},
    {id:3,nombre:"Pastel Tres Leches",categoria:"Pasteles",precio:480,descripcion:"Bizcocho suave bañado en nuestra mezcla tradicional.",imagen:imagen("Pasteles",3),etiqueta:"CLÁSICO"},
    {id:4,nombre:"Pastel Vainilla & Frutos Rojos",categoria:"Pasteles",precio:590,descripcion:"Vainilla, crema ligera, fresas y frutos del bosque.",imagen:imagen("Pasteles",4),etiqueta:"PREMIUM"},
    {id:5,nombre:"Pastel Ferrero",categoria:"Pasteles",precio:650,descripcion:"Chocolate, avellanas tostadas y crema de cacao.",imagen:imagen("Pasteles",5),etiqueta:"PREMIUM"},
    {id:6,nombre:"Pastel Limón Siciliano",categoria:"Pasteles",precio:510,descripcion:"Notas cítricas con crema suave y ralladura de limón.",imagen:imagen("Pasteles",6),etiqueta:"NUEVO"},
    {id:7,nombre:"Pastel Caramelo Salado",categoria:"Pasteles",precio:610,descripcion:"Caramelo artesanal, vainilla y un delicado toque de sal.",imagen:imagen("Pasteles",7),etiqueta:"ESPECIAL"},
    {id:8,nombre:"Pastel Selva Negra",categoria:"Pasteles",precio:580,descripcion:"Chocolate oscuro, cerezas y crema batida artesanal.",imagen:imagen("Pasteles",8),etiqueta:"CLÁSICO"},
    {id:9,nombre:"Pastel Café Moka",categoria:"Pasteles",precio:570,descripcion:"Café espresso, chocolate y crema moka aterciopelada.",imagen:imagen("Pasteles",9),etiqueta:"ESPECIAL"},
    {id:10,nombre:"Pastel Pistache",categoria:"Pasteles",precio:680,descripcion:"Bizcocho delicado con crema premium de pistache.",imagen:imagen("Pasteles",10),etiqueta:"PREMIUM"},
    {id:11,nombre:"Pastel Fresa Champagne",categoria:"Pasteles",precio:690,descripcion:"Fresas frescas con elegante crema sabor champagne.",imagen:imagen("Pasteles",11),etiqueta:"SIGNATURE"},
    {id:12,nombre:"Pastel Oreo Deluxe",categoria:"Pasteles",precio:540,descripcion:"Chocolate, crema suave y abundantes trozos de galleta.",imagen:imagen("Pasteles",12),etiqueta:"FAVORITO"},
    {id:13,nombre:"Pastel Naranja & Chocolate",categoria:"Pasteles",precio:560,descripcion:"Chocolate semi amargo con notas frescas de naranja.",imagen:imagen("Pasteles",13),etiqueta:"ARTESANAL"},

    {id:14,nombre:"Gelatina Mosaico Premium",categoria:"Gelatinas",precio:260,descripcion:"Colorida selección de sabores con base cremosa.",imagen:imagen("Gelatinas",21),etiqueta:"CLÁSICO"},
    {id:15,nombre:"Gelatina Fresa Cremosa",categoria:"Gelatinas",precio:230,descripcion:"Fresa dulce con textura cremosa y decoración artesanal.",imagen:imagen("Gelatinas",22),etiqueta:"FAVORITO"},
    {id:16,nombre:"Gelatina Limón",categoria:"Gelatinas",precio:210,descripcion:"Refrescante sabor cítrico con acabado ligero.",imagen:imagen("Gelatinas",23),etiqueta:"FRESCA"},
    {id:17,nombre:"Gelatina Frutos Rojos",categoria:"Gelatinas",precio:280,descripcion:"Mezcla de frutos rojos y decoración con fruta fresca.",imagen:imagen("Gelatinas",24),etiqueta:"PREMIUM"},
    {id:18,nombre:"Gelatina Piña Coco",categoria:"Gelatinas",precio:250,descripcion:"Combinación tropical de piña y suave crema de coco.",imagen:imagen("Gelatinas",25),etiqueta:"TROPICAL"},
    {id:19,nombre:"Gelatina Café",categoria:"Gelatinas",precio:250,descripcion:"Sabor intenso de café con delicado acabado cremoso.",imagen:imagen("Gelatinas",26),etiqueta:"ESPECIAL"},
    {id:20,nombre:"Gelatina Durazno",categoria:"Gelatinas",precio:240,descripcion:"Gelatina frutal con trozos seleccionados de durazno.",imagen:imagen("Gelatinas",27),etiqueta:"CLÁSICO"},
    {id:21,nombre:"Gelatina Mango",categoria:"Gelatinas",precio:250,descripcion:"Mango tropical de sabor intenso y textura delicada.",imagen:imagen("Gelatinas",28),etiqueta:"TROPICAL"},
    {id:22,nombre:"Gelatina Chocolate",categoria:"Gelatinas",precio:270,descripcion:"Chocolate cremoso con delicada presentación gourmet.",imagen:imagen("Gelatinas",29),etiqueta:"GOURMET"},
    {id:23,nombre:"Gelatina Uva",categoria:"Gelatinas",precio:220,descripcion:"Sabor frutal de uva con acabado brillante y elegante.",imagen:imagen("Gelatinas",30),etiqueta:"FRESCA"},
    {id:24,nombre:"Gelatina Yogurt & Fresa",categoria:"Gelatinas",precio:280,descripcion:"Yogurt cremoso combinado con fresa natural.",imagen:imagen("Gelatinas",31),etiqueta:"PREMIUM"},
    {id:25,nombre:"Gelatina Vainilla Almendra",categoria:"Gelatinas",precio:290,descripcion:"Vainilla suave con notas delicadas de almendra.",imagen:imagen("Gelatinas",32),etiqueta:"SIGNATURE"},

    {id:26,nombre:"Cupcake Chocolate",categoria:"Cupcakes",precio:58,descripcion:"Chocolate intenso con crema sedosa de cacao.",imagen:imagen("Cupcakes",41),etiqueta:"BEST SELLER"},
    {id:27,nombre:"Cupcake Vainilla",categoria:"Cupcakes",precio:52,descripcion:"Vainilla clásica con buttercream artesanal.",imagen:imagen("Cupcakes",42),etiqueta:"CLÁSICO"},
    {id:28,nombre:"Cupcake Red Velvet",categoria:"Cupcakes",precio:62,descripcion:"Red velvet con tradicional crema de queso.",imagen:imagen("Cupcakes",43),etiqueta:"FAVORITO"},
    {id:29,nombre:"Cupcake Oreo",categoria:"Cupcakes",precio:60,descripcion:"Chocolate, crema de vainilla y galleta Oreo.",imagen:imagen("Cupcakes",44),etiqueta:"FAVORITO"},
    {id:30,nombre:"Cupcake Fresa",categoria:"Cupcakes",precio:58,descripcion:"Bizcocho suave con crema y fresas naturales.",imagen:imagen("Cupcakes",45),etiqueta:"FRESCO"},
    {id:31,nombre:"Cupcake Limón",categoria:"Cupcakes",precio:56,descripcion:"Ligero bizcocho con crema cítrica de limón.",imagen:imagen("Cupcakes",46),etiqueta:"NUEVO"},
    {id:32,nombre:"Cupcake Caramelo",categoria:"Cupcakes",precio:62,descripcion:"Vainilla con caramelo artesanal y toque de sal.",imagen:imagen("Cupcakes",47),etiqueta:"GOURMET"},
    {id:33,nombre:"Cupcake Ferrero",categoria:"Cupcakes",precio:72,descripcion:"Chocolate, avellana y cobertura estilo Ferrero.",imagen:imagen("Cupcakes",48),etiqueta:"PREMIUM"},
    {id:34,nombre:"Cupcake Frambuesa",categoria:"Cupcakes",precio:64,descripcion:"Vainilla delicada con crema y frambuesas.",imagen:imagen("Cupcakes",49),etiqueta:"PREMIUM"},
    {id:35,nombre:"Cupcake Café",categoria:"Cupcakes",precio:60,descripcion:"Bizcocho suave con buttercream sabor espresso.",imagen:imagen("Cupcakes",50),etiqueta:"ESPECIAL"},
    {id:36,nombre:"Cupcake Pistache",categoria:"Cupcakes",precio:75,descripcion:"Crema premium de pistache y bizcocho de vainilla.",imagen:imagen("Cupcakes",51),etiqueta:"SIGNATURE"},
    {id:37,nombre:"Cupcake Nutella",categoria:"Cupcakes",precio:68,descripcion:"Chocolate con relleno y cobertura de avellana.",imagen:imagen("Cupcakes",52),etiqueta:"BEST SELLER"},
    {id:38,nombre:"Cupcake Coco",categoria:"Cupcakes",precio:58,descripcion:"Bizcocho delicado con crema y coco tostado.",imagen:imagen("Cupcakes",53),etiqueta:"ARTESANAL"},

    {id:39,nombre:"Pancakes Clásicos",categoria:"Pancakes",precio:145,descripcion:"Pancakes esponjosos con mantequilla y miel.",imagen:imagen("Pancakes",61),etiqueta:"CLÁSICO"},
    {id:40,nombre:"Pancakes Frutos Rojos",categoria:"Pancakes",precio:185,descripcion:"Fresas, moras, frambuesas y delicada crema.",imagen:imagen("Pancakes",62),etiqueta:"FAVORITO"},
    {id:41,nombre:"Pancakes Chocolate",categoria:"Pancakes",precio:175,descripcion:"Chocolate, cacao y salsa artesanal de chocolate.",imagen:imagen("Pancakes",63),etiqueta:"BEST SELLER"},
    {id:42,nombre:"Pancakes Plátano",categoria:"Pancakes",precio:165,descripcion:"Plátano fresco, miel y un toque de canela.",imagen:imagen("Pancakes",64),etiqueta:"CLÁSICO"},
    {id:43,nombre:"Pancakes Nutella",categoria:"Pancakes",precio:195,descripcion:"Crema de avellana, fruta fresca y azúcar glass.",imagen:imagen("Pancakes",65),etiqueta:"FAVORITO"},
    {id:44,nombre:"Pancakes Caramelo",categoria:"Pancakes",precio:185,descripcion:"Caramelo artesanal y crema de vainilla.",imagen:imagen("Pancakes",66),etiqueta:"GOURMET"},
    {id:45,nombre:"Pancakes Oreo",categoria:"Pancakes",precio:190,descripcion:"Chocolate, galletas Oreo y crema dulce.",imagen:imagen("Pancakes",67),etiqueta:"ESPECIAL"},
    {id:46,nombre:"Pancakes Fresa",categoria:"Pancakes",precio:180,descripcion:"Fresas naturales con crema y miel.",imagen:imagen("Pancakes",68),etiqueta:"FRESCO"},
    {id:47,nombre:"Pancakes Blueberry",categoria:"Pancakes",precio:185,descripcion:"Blueberries frescos y jarabe artesanal.",imagen:imagen("Pancakes",69),etiqueta:"PREMIUM"},
    {id:48,nombre:"Pancakes Canela",categoria:"Pancakes",precio:160,descripcion:"Canela, azúcar mascabado y crema de vainilla.",imagen:imagen("Pancakes",70),etiqueta:"ARTESANAL"},
    {id:49,nombre:"Pancakes Pistache",categoria:"Pancakes",precio:220,descripcion:"Crema premium de pistache y frutos seleccionados.",imagen:imagen("Pancakes",71),etiqueta:"SIGNATURE"},
    {id:50,nombre:"Pancakes Dulce Encanto",categoria:"Pancakes",precio:235,descripcion:"Nuestra combinación especial de frutas, chocolate y crema.",imagen:imagen("Pancakes",72),etiqueta:"SIGNATURE"}
];


/* Crea una copia inicial del catálogo para trabajar con filtros. */
let productosVisibles = [...productos];

/* Guarda la categoría activa; inicialmente se muestran todos. */
let categoriaActual = "Todos";

/* Guarda los productos agregados al pedido. */
let carrito = [];


/**
 * @brief Genera las tarjetas de productos dentro del HTML.
 *
 * @param {Array} lista Lista de productos que se desea mostrar.
 *
 * @par Glosario de mostrarProductos()
 * - document.getElementById(): obtiene un elemento por id.
 * - innerHTML: lee o reemplaza el HTML interior.
 * - forEach(): recorre cada elemento de un arreglo.
 * - createElement(): crea un elemento HTML desde JavaScript.
 * - className: asigna una clase CSS.
 * - appendChild(): inserta un nodo dentro de otro.
 * - toLocaleString(): formatea números según una región.
 */
function mostrarProductos(lista = productosVisibles) {

    /* Localiza el div del catálogo. */
    const contenedor = document.getElementById("listaProductos");

    /* Elimina tarjetas anteriores antes de redibujar. */
    contenedor.innerHTML = "";

    /* Recorre todos los productos que se deben mostrar. */
    lista.forEach(producto => {

        /* Crea una etiqueta article nueva. */
        const tarjeta = document.createElement("article");

        /* Asigna la clase usada por CSS. */
        tarjeta.className = "product-card";

        /* Construye el contenido visual de la tarjeta. */
        tarjeta.innerHTML = `
            <div class="product-image-container">

                <span class="product-badge">
                    ${producto.etiqueta}
                </span>

                <button class="favorite">
                    ♡
                </button>

                <img
                    class="product-image"
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    onerror="
                        this.src='https://placehold.co/900x700/f6ece8/6b2737?text=Dulce+Encanto'
                    "
                >
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${producto.categoria}
                </span>

                <h3>
                    ${producto.nombre}
                </h3>

                <p class="product-description">
                    ${producto.descripcion}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        $${producto.precio.toLocaleString("es-MX")}
                    </span>

                    <button
                        class="add-cart"
                        title="Agregar al pedido"
                        onclick="agregarAlCarrito(${producto.id})"
                    >
                        +
                    </button>

                </div>

            </div>
        `;

        /* Inserta la tarjeta terminada dentro del catálogo. */
        contenedor.appendChild(tarjeta);
    });

    /* Actualiza el texto que indica cuántos productos son visibles. */
    document.getElementById("cantidadResultados").textContent =
        `${lista.length} productos`;
}


/**
 * @brief Selecciona una categoría y vuelve a aplicar los filtros.
 *
 * @param {string} categoria Categoría elegida.
 * @param {HTMLElement} boton Botón HTML que fue presionado.
 *
 * @par Glosario de filtrarProductos()
 * - querySelectorAll(): obtiene todos los elementos que coinciden con un selector.
 * - classList: administra clases CSS de un elemento.
 * - remove(): elimina una clase.
 * - add(): agrega una clase.
 * - this: referencia al elemento que generó el evento.
 */
function filtrarProductos(categoria, boton) {

    /* Guarda la nueva categoría activa. */
    categoriaActual = categoria;

    /* Obtiene todos los botones y recorre la colección. */
    document
        .querySelectorAll(".filter-btn")
        .forEach(btn => {

            /* Quita la clase active de todos. */
            btn.classList.remove("active");
        });

    /* Marca como activo únicamente el botón seleccionado. */
    boton.classList.add("active");

    /* Vuelve a filtrar el catálogo. */
    aplicarFiltros();
}


/**
 * @brief Ejecuta la búsqueda cada vez que el usuario escribe.
 *
 * @par Glosario de buscarProductos()
 * - llamada de función: ejecuta una función previamente declarada.
 */
function buscarProductos() {

    /* Reutiliza la función principal de filtrado. */
    aplicarFiltros();
}


/**
 * @brief Filtra simultáneamente por categoría y texto.
 *
 * @par Glosario de aplicarFiltros()
 * - value: valor actual de un input.
 * - toLowerCase(): convierte texto a minúsculas.
 * - trim(): elimina espacios al inicio y al final.
 * - filter(): crea un arreglo con elementos que cumplen una condición.
 * - includes(): comprueba si una cadena contiene otra.
 * - ||: operador OR lógico.
 * - &&: operador AND lógico.
 */
function aplicarFiltros() {

    /* Obtiene lo escrito en el buscador. */
    const texto =
        document
            .getElementById("buscador")
            .value
            .toLowerCase()
            .trim();

    /* Crea un nuevo arreglo solo con productos que cumplen los filtros. */
    productosVisibles =
        productos.filter(producto => {

            /* La categoría es válida si se seleccionó Todos o coincide exactamente. */
            const categoriaCorrecta =
                categoriaActual === "Todos" ||
                producto.categoria === categoriaActual;

            /* Busca el texto dentro del nombre o descripción. */
            const textoCorrecto =
                producto.nombre.toLowerCase().includes(texto)
                ||
                producto.descripcion.toLowerCase().includes(texto);

            /* El producto debe cumplir ambas condiciones. */
            return categoriaCorrecta && textoCorrecto;
        });

    /* Redibuja el catálogo usando únicamente resultados válidos. */
    mostrarProductos(productosVisibles);
}


/**
 * @brief Ordena los productos visibles.
 *
 * @par Glosario de ordenarProductos()
 * - sort(): ordena un arreglo.
 * - spread [...]: crea una copia superficial de un arreglo.
 * - a, b: elementos comparados por sort().
 * - localeCompare(): compara texto alfabéticamente.
 */
function ordenarProductos() {

    /* Lee la opción seleccionada en el elemento select. */
    const opcion =
        document.getElementById("ordenPrecio").value;

    /* Copia los productos visibles para ordenarlos sin alterar el arreglo base. */
    let lista = [...productosVisibles];

    /* Si se eligió menor, ordena precio ascendente. */
    if (opcion === "menor") {
        lista.sort(
            (a, b) => a.precio - b.precio
        );
    }

    /* Si se eligió mayor, ordena precio descendente. */
    if (opcion === "mayor") {
        lista.sort(
            (a, b) => b.precio - a.precio
        );
    }

    /* Si se eligió nombre, ordena alfabéticamente. */
    if (opcion === "nombre") {
        lista.sort(
            (a, b) =>
                a.nombre.localeCompare(b.nombre)
        );
    }

    /* Muestra el orden resultante. */
    mostrarProductos(lista);
}


/**
 * @brief Agrega un producto al carrito o incrementa su cantidad.
 *
 * @param {number} id Identificador del producto.
 *
 * @par Glosario de agregarAlCarrito()
 * - find(): devuelve el primer elemento que cumple una condición.
 * - ===: igualdad estricta.
 * - push(): agrega un elemento al final de un arreglo.
 * - ...producto: copia las propiedades de un objeto.
 * - cantidad++: incrementa cantidad en una unidad.
 */
function agregarAlCarrito(id) {

    /* Localiza el producto en el catálogo por su id. */
    const producto =
        productos.find(
            producto => producto.id === id
        );

    /* Comprueba si ya existe en el carrito. */
    const existente =
        carrito.find(
            item => item.id === id
        );

    /* Si ya existe, solo aumenta cantidad. */
    if (existente) {
        existente.cantidad++;
    }

    /* Si no existe, crea una nueva entrada con cantidad 1. */
    else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    /* Actualiza contenido y total del carrito. */
    actualizarCarrito();

    /* Abre el carrito para que el usuario vea el resultado. */
    abrirCarrito();
}


/**
 * @brief Reconstruye visualmente el carrito y calcula su total.
 *
 * @par Glosario de actualizarCarrito()
 * - reduce(): combina todos los elementos de un arreglo en un solo valor.
 * - textContent: modifica únicamente texto de un elemento.
 * - +=: concatena o suma según el tipo de dato.
 * - minimumFractionDigits: fuerza un número mínimo de decimales.
 */
function actualizarCarrito() {

    /* Localiza el contenedor de los artículos. */
    const contenedor =
        document.getElementById("itemsCarrito");

    /* Suma las cantidades de todos los artículos. */
    const cantidadTotal =
        carrito.reduce(
            (total, item) =>
                total + item.cantidad,
            0
        );

    /* Actualiza la burbuja numérica del header. */
    document.getElementById(
        "contadorCarrito"
    ).textContent =
        cantidadTotal;

    /* Si no hay productos, muestra mensaje de carrito vacío. */
    if (carrito.length === 0) {

        contenedor.innerHTML = `
            <div class="empty-cart">
                <span>🧁</span>
                <h3>Tu pedido está vacío</h3>
                <p>Agrega alguna de nuestras creaciones.</p>
            </div>
        `;
    }

    /* Si sí existen productos, los muestra uno por uno. */
    else {

        /* Limpia el contenedor antes de reconstruirlo. */
        contenedor.innerHTML = "";

        /* Recorre los productos del pedido. */
        carrito.forEach(item => {

            /* Agrega una fila de producto. */
            contenedor.innerHTML += `
                <div class="cart-item">

                    <img
                        src="${item.imagen}"
                        alt="${item.nombre}"
                    >

                    <div>

                        <h4>
                            ${item.nombre}
                        </h4>

                        <small>
                            Cantidad:
                            ${item.cantidad}
                        </small>

                        <p>
                            $${(
                                item.precio *
                                item.cantidad
                            ).toLocaleString("es-MX")}
                        </p>

                    </div>

                    <button
                        onclick="eliminarDelCarrito(${item.id})"
                    >
                        ×
                    </button>

                </div>
            `;
        });
    }

    /* Calcula la suma monetaria del pedido. */
    const total =
        carrito.reduce(
            (suma, item) =>
                suma +
                item.precio *
                item.cantidad,
            0
        );

    /* Muestra el total con formato de México y dos decimales. */
    document.getElementById(
        "totalCarrito"
    ).textContent =
        `$${total.toLocaleString(
            "es-MX",
            {
                minimumFractionDigits: 2
            }
        )}`;
}


/**
 * @brief Elimina por completo un producto del carrito.
 *
 * @param {number} id Identificador que se desea eliminar.
 *
 * @par Glosario de eliminarDelCarrito()
 * - !==: desigualdad estricta.
 * - filter(): conserva únicamente elementos cuya condición es true.
 */
function eliminarDelCarrito(id) {

    /* Conserva todos los artículos excepto el que tenga el id indicado. */
    carrito =
        carrito.filter(
            producto => producto.id !== id
        );

    /* Redibuja el carrito después de eliminar. */
    actualizarCarrito();
}


/**
 * @brief Abre el carrito lateral.
 *
 * @par Glosario de abrirCarrito()
 * - classList.add(): agrega una clase CSS.
 * - active: clase que cambia el estado visual de cerrado a abierto.
 */
function abrirCarrito() {

    /* Activa el panel. */
    document
        .getElementById("carrito")
        .classList.add("active");

    /* Activa el fondo oscuro. */
    document
        .getElementById("overlay")
        .classList.add("active");
}


/**
 * @brief Cierra el carrito lateral.
 *
 * @par Glosario de cerrarCarrito()
 * - classList.remove(): elimina una clase CSS.
 */
function cerrarCarrito() {

    /* Oculta el panel. */
    document
        .getElementById("carrito")
        .classList.remove("active");

    /* Oculta el fondo oscuro. */
    document
        .getElementById("overlay")
        .classList.remove("active");
}


/**
 * @brief Valida y confirma el pedido actual.
 *
 * @par Glosario de finalizarPedido()
 * - length: cantidad de elementos de un arreglo.
 * - alert(): muestra una ventana de mensaje.
 * - return: termina la función inmediatamente.
 * - []: arreglo vacío.
 */
function finalizarPedido() {

    /* Impide confirmar un carrito sin artículos. */
    if (carrito.length === 0) {

        /* Informa qué falta. */
        alert(
            "Primero agrega productos a tu pedido."
        );

        /* Detiene la función. */
        return;
    }

    /* Confirma el registro. */
    alert(
        "¡Pedido registrado correctamente en Dulce Encanto!"
    );

    /* Vacía el carrito. */
    carrito = [];

    /* Actualiza la interfaz a estado vacío. */
    actualizarCarrito();

    /* Cierra el panel. */
    cerrarCarrito();
}


/**
 * @brief Desplaza suavemente la página hasta el catálogo.
 *
 * @par Glosario de irProductos()
 * - scrollIntoView(): desplaza el documento hasta un elemento.
 * - behavior: define el tipo de desplazamiento.
 * - smooth: desplazamiento animado.
 */
function irProductos() {

    /* Localiza productos y desplaza la ventana. */
    document
        .getElementById("productos")
        .scrollIntoView({
            behavior: "smooth"
        });
}


/**
 * @brief Muestra el modal para agregar productos.
 *
 * @par Glosario de mostrarFormulario()
 * - modal: ventana que aparece sobre la página.
 */
function mostrarFormulario() {

    /* Agrega active al modal. */
    document
        .getElementById("modalProducto")
        .classList.add("active");
}


/**
 * @brief Cierra el formulario de nuevo producto.
 */
function cerrarFormulario() {

    /* Elimina active para ocultar el modal. */
    document
        .getElementById("modalProducto")
        .classList.remove("active");
}


/**
 * @brief Valida los campos y agrega un producto nuevo al catálogo.
 *
 * @par Glosario de agregarProductoNuevo()
 * - Number(): convierte un dato a número.
 * - Date.now(): genera un número basado en fecha y hora actual.
 * - Math.random(): genera un decimal aleatorio.
 * - Math.floor(): redondea hacia abajo.
 * - unshift(): agrega un elemento al inicio del arreglo.
 */
function agregarProductoNuevo() {

    /* Obtiene y limpia el nombre. */
    const nombre =
        document
            .getElementById("nuevoNombre")
            .value
            .trim();

    /* Obtiene la categoría seleccionada. */
    const categoria =
        document
            .getElementById("nuevaCategoria")
            .value;

    /* Convierte el precio a número. */
    const precio =
        Number(
            document
                .getElementById("nuevoPrecio")
                .value
        );

    /* Obtiene y limpia la descripción. */
    const descripcion =
        document
            .getElementById("nuevaDescripcion")
            .value
            .trim();

    /* Valida campos obligatorios y precio positivo. */
    if (
        nombre === "" ||
        precio <= 0 ||
        descripcion === ""
    ) {

        /* Informa que falta información válida. */
        alert(
            "Completa correctamente todos los campos."
        );

        /* Termina sin crear el producto. */
        return;
    }

    /* Construye el objeto del nuevo producto. */
    const nuevoProducto = {

        /* Genera un id basado en milisegundos actuales. */
        id: Date.now(),

        /* Guarda nombre. */
        nombre: nombre,

        /* Guarda categoría. */
        categoria: categoria,

        /* Guarda precio. */
        precio: precio,

        /* Guarda descripción. */
        descripcion: descripcion,

        /* Genera una imagen asociada a la categoría. */
        imagen: imagen(
            categoria,
            Math.floor(
                Math.random() * 500
            ) + 100
        ),

        /* Marca el producto como nuevo. */
        etiqueta: "NUEVO"
    };

    /* Inserta el nuevo producto al inicio del catálogo. */
    productos.unshift(
        nuevoProducto
    );

    /* Actualiza la copia visible. */
    productosVisibles =
        [...productos];

    /* Redibuja el catálogo. */
    mostrarProductos(
        productosVisibles
    );

    /* Cierra el modal. */
    cerrarFormulario();

    /* Limpia el campo nombre. */
    document.getElementById(
        "nuevoNombre"
    ).value = "";

    /* Limpia el campo precio. */
    document.getElementById(
        "nuevoPrecio"
    ).value = "";

    /* Limpia la descripción. */
    document.getElementById(
        "nuevaDescripcion"
    ).value = "";

    /* Confirma el alta. */
    alert(
        "Producto agregado correctamente."
    );

    /* Lleva al catálogo para ver el nuevo producto. */
    irProductos();
}


/**
 * @brief Calcula y muestra indicadores actuales.
 *
 * @par Glosario de mostrarVentas()
 * - reduce(): acumula valores.
 * - productos.length: número de productos registrados.
 * - classList.add(): hace visible el modal.
 */
function mostrarVentas() {

    /* Suma las unidades que hay en el carrito. */
    const cantidad =
        carrito.reduce(
            (total, item) =>
                total + item.cantidad,
            0
        );

    /* Calcula el valor monetario del carrito. */
    const total =
        carrito.reduce(
            (suma, item) =>
                suma +
                item.precio *
                item.cantidad,
            0
        );

    /* Muestra cuántos productos existen en el catálogo. */
    document.getElementById(
        "ventasProductos"
    ).textContent =
        productos.length;

    /* Muestra cuántas unidades hay en pedido. */
    document.getElementById(
        "ventasPedido"
    ).textContent =
        cantidad;

    /* Muestra el valor monetario actual. */
    document.getElementById(
        "ventasTotal"
    ).textContent =
        `$${total.toLocaleString(
            "es-MX"
        )}`;

    /* Abre el modal de ventas. */
    document
        .getElementById(
            "modalVentas"
        )
        .classList.add("active");
}


/**
 * @brief Cierra la ventana de ventas.
 */
function cerrarVentas() {

    /* Quita la clase active. */
    document
        .getElementById(
            "modalVentas"
        )
        .classList.remove("active");
}


/**
 * @brief Inicializa la página cuando el HTML ya terminó de cargarse.
 *
 * @par Glosario del evento DOMContentLoaded
 * - document: representa el documento HTML.
 * - addEventListener(): registra una función para un evento.
 * - DOMContentLoaded: evento que ocurre cuando el HTML ya fue interpretado.
 * - =>: sintaxis de función flecha.
 */
document.addEventListener(
    "DOMContentLoaded",
    () => {

        /* Genera inicialmente las 50 tarjetas. */
        mostrarProductos();

        /* Inicializa el carrito vacío y su contador. */
        actualizarCarrito();
    }
);
