/**
 * @file Reposteria_Dulce_Encanto.cpp
 * @brief Sistema de pedidos para la repostería "Dulce Encanto".
 *
 * @details
 * Este programa administra un catálogo de productos, registra pedidos,
 * mantiene los pedidos pendientes en una cola FIFO, permite atenderlos
 * y muestra un resumen de ingresos.
 *
 * El código está documentado con Doxygen y además contiene comentarios
 * explicativos prácticamente línea por línea para facilitar su estudio.
 *
 * Estructuras principales utilizadas:
 * - std::vector: almacena el catálogo y los productos de cada pedido.
 * - std::queue: mantiene los pedidos pendientes en orden FIFO.
 *
 * @author Cecilia Romero Granados
 * @date 2026
 * @version 1.0
 */

/* Incluye herramientas para dar formato a números y columnas. */
#include <iomanip>

/* Incluye cin y cout para entrada y salida por consola. */
#include <iostream>

/* Incluye numeric_limits, utilizado para limpiar entradas inválidas. */
#include <limits>

/* Incluye std::queue para manejar la fila de pedidos pendientes. */
#include <queue>

/* Incluye std::string para trabajar con cadenas de texto. */
#include <string>

/* Incluye std::vector para almacenar colecciones dinámicas. */
#include <vector>

/**
 * Permite usar nombres como cout, cin, string, vector y queue
 * sin escribir el prefijo std:: en cada línea.
 */
using namespace std;


/**
 * @struct Producto
 * @brief Representa un producto disponible en la repostería.
 *
 * @details
 * Cada producto contiene un identificador, un nombre y un precio.
 *
 * @par Glosario de la estructura
 * - struct: estructura que agrupa varias variables relacionadas.
 * - int: tipo de dato entero.
 * - string: cadena de caracteres.
 * - double: número decimal de doble precisión.
 */
struct Producto {

    /* Identificador numérico único del producto. */
    int id;

    /* Nombre comercial del producto. */
    string nombre;

    /* Precio unitario del producto. */
    double precio;
};


/**
 * @struct DetallePedido
 * @brief Representa un producto específico agregado a un pedido.
 *
 * @details
 * Guarda el producto elegido y la cantidad solicitada.
 *
 * @par Glosario de la estructura
 * - Producto: estructura que contiene id, nombre y precio.
 * - cantidad: número de unidades pedidas.
 */
struct DetallePedido {

    /* Copia del producto seleccionado por el cliente. */
    Producto producto;

    /* Número de unidades solicitadas del producto. */
    int cantidad;
};


/**
 * @struct Pedido
 * @brief Representa un pedido completo de un cliente.
 *
 * @details
 * Un pedido tiene folio, nombre del cliente, una lista de productos
 * y un total monetario.
 *
 * @par Glosario de la estructura
 * - folio: número que identifica un pedido.
 * - vector: contenedor dinámico de elementos.
 * - DetallePedido: producto y cantidad dentro del pedido.
 * - total: suma económica del pedido.
 */
struct Pedido {

    /* Número consecutivo que identifica el pedido. */
    int folio;

    /* Nombre del cliente que realiza el pedido. */
    string cliente;

    /* Vector que contiene todos los productos solicitados. */
    vector<DetallePedido> productos;

    /* Importe total del pedido. */
    double total;
};


/**
 * @brief Lee y valida un número entero dentro de un intervalo.
 *
 * @details
 * La función solicita un valor al usuario y no termina hasta recibir
 * un número entero que se encuentre entre minimo y maximo.
 * También limpia el estado de cin cuando la entrada es inválida.
 *
 * @param mensaje Texto que se muestra antes de solicitar el dato.
 * @param minimo Valor mínimo permitido.
 * @param maximo Valor máximo permitido.
 * @return Entero válido introducido por el usuario.
 *
 * @par Glosario de leerEntero()
 * - const: indica que un dato no será modificado.
 * - string&: referencia a una cadena, evita copiarla innecesariamente.
 * - while(true): ciclo que continúa hasta ejecutar return.
 * - cin: flujo de entrada estándar.
 * - &&: operador lógico AND; ambas condiciones deben ser verdaderas.
 * - numeric_limits: obtiene límites de tipos numéricos.
 * - streamsize: tipo usado por los flujos de C++.
 * - cin.ignore(): descarta caracteres pendientes de la entrada.
 * - cin.clear(): limpia el estado de error de cin.
 * - return: finaliza la función y devuelve un valor.
 */
int leerEntero(const string& mensaje, int minimo, int maximo) {

    /* Variable donde se almacenará temporalmente el valor capturado. */
    int valor;

    /* Repite el proceso hasta que el usuario introduzca un dato válido. */
    while (true) {

        /* Muestra el mensaje recibido como parámetro. */
        cout << mensaje;

        /*
         * Intenta leer un entero y al mismo tiempo comprueba
         * que esté dentro del intervalo permitido.
         */
        if (cin >> valor && valor >= minimo && valor <= maximo) {

            /*
             * Elimina el salto de línea y cualquier dato restante
             * que haya quedado en el buffer de entrada.
             */
            cin.ignore(numeric_limits<streamsize>::max(), '\n');

            /* Devuelve el número válido y termina la función. */
            return valor;
        }

        /* Informa al usuario que la entrada no es válida. */
        cout << "Entrada no valida. Escribe un numero entre " << minimo
             << " y " << maximo << ".\n";

        /* Limpia la bandera de error que pudo generar cin. */
        cin.clear();

        /* Descarta la entrada incorrecta hasta encontrar un salto de línea. */
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
    }
}


/**
 * @brief Lee una cadena de texto y evita campos vacíos.
 *
 * @details
 * Solicita texto mediante getline(). Si el usuario no escribe nada,
 * vuelve a solicitarlo hasta recibir una cadena válida.
 *
 * @param mensaje Texto que se muestra antes de capturar el dato.
 * @return Cadena no vacía escrita por el usuario.
 *
 * @par Glosario de leerTexto()
 * - getline(): lee una línea completa, incluyendo espacios.
 * - do...while: ejecuta primero el bloque y después evalúa la condición.
 * - empty(): devuelve true cuando la cadena está vacía.
 * - string: tipo de dato utilizado para texto.
 */
string leerTexto(const string& mensaje) {

    /* Variable donde se almacenará el texto escrito. */
    string texto;

    /* Ejecuta al menos una vez la solicitud del texto. */
    do {

        /* Muestra el mensaje de solicitud. */
        cout << mensaje;

        /* Lee toda la línea escrita por el usuario. */
        getline(cin, texto);

        /* Comprueba si el usuario dejó el dato vacío. */
        if (texto.empty()) {

            /* Muestra un mensaje de validación. */
            cout << "El dato no puede quedar vacio.\n";
        }

    /* Repite mientras la cadena permanezca vacía. */
    } while (texto.empty());

    /* Devuelve el texto válido. */
    return texto;
}


/**
 * @brief Muestra en consola todos los productos del catálogo.
 *
 * @param catalogo Vector de productos que se desea imprimir.
 *
 * @par Glosario de mostrarCatalogo()
 * - void: indica que la función no devuelve un valor.
 * - vector: contenedor dinámico de elementos.
 * - const vector<Producto>&: recibe el vector sin copiarlo y sin modificarlo.
 * - left: alinea el contenido hacia la izquierda.
 * - setw(): define el ancho de una columna.
 * - fixed: usa notación decimal fija.
 * - setprecision(2): muestra dos cifras decimales.
 * - for basado en rango: recorre directamente todos los elementos.
 */
void mostrarCatalogo(const vector<Producto>& catalogo) {

    /* Imprime el encabezado principal del catálogo. */
    cout << "\n========== CATALOGO DE REPOSTERIA ==========\n";

    /* Imprime los títulos de las columnas con espacios definidos. */
    cout << left << setw(6) << "ID" << setw(28) << "Producto" << "Precio\n";

    /* Imprime una línea visual de separación. */
    cout << "--------------------------------------------\n";

    /* Configura cout para mostrar los precios con dos decimales. */
    cout << fixed << setprecision(2);

    /* Recorre cada producto almacenado en el vector. */
    for (const Producto& producto : catalogo) {

        /* Imprime id, nombre y precio del producto actual. */
        cout << left << setw(6) << producto.id << setw(28) << producto.nombre
             << "$" << producto.precio << '\n';
    }
}


/**
 * @brief Busca un producto por su identificador.
 *
 * @param catalogo Vector donde se realizará la búsqueda.
 * @param id Identificador que se desea localizar.
 * @return Puntero al producto encontrado o nullptr si no existe.
 *
 * @par Glosario de buscarProducto()
 * - const Producto*: puntero a un Producto que no debe modificarse.
 * - &: operador que obtiene la dirección de memoria de una variable.
 * - puntero: variable que almacena una dirección de memoria.
 * - nullptr: valor especial que indica que un puntero no apunta a un objeto.
 * - ==: operador de comparación de igualdad.
 */
const Producto* buscarProducto(const vector<Producto>& catalogo, int id) {

    /* Recorre uno por uno los productos del catálogo. */
    for (const Producto& producto : catalogo) {

        /* Comprueba si el identificador coincide con el solicitado. */
        if (producto.id == id) {

            /* Devuelve la dirección de memoria del producto encontrado. */
            return &producto;
        }
    }

    /* Si ningún producto coincide, devuelve un puntero nulo. */
    return nullptr;
}


/**
 * @brief Muestra la información completa de un pedido.
 *
 * @param pedido Pedido que se desea imprimir.
 *
 * @par Glosario de mostrarPedido()
 * - const Pedido&: referencia de solo lectura a un pedido.
 * - detalle: elemento individual del vector de productos.
 * - multiplicación precio*cantidad: calcula el subtotal.
 * - setprecision(2): limita la salida monetaria a dos decimales.
 */
void mostrarPedido(const Pedido& pedido) {

    /* Imprime el folio y el nombre del cliente. */
    cout << "\nFolio: " << pedido.folio << " | Cliente: " << pedido.cliente << '\n';

    /* Recorre todos los productos agregados al pedido. */
    for (const DetallePedido& detalle : pedido.productos) {

        /* Imprime cantidad, nombre y subtotal de cada producto. */
        cout << "  - " << detalle.cantidad << " x " << detalle.producto.nombre
             << " ($" << fixed << setprecision(2)
             << detalle.producto.precio * detalle.cantidad << ")\n";
    }

    /* Imprime el total general del pedido. */
    cout << "Total: $" << fixed << setprecision(2) << pedido.total << '\n';
}


/**
 * @brief Registra un nuevo pedido y lo agrega a la cola de pendientes.
 *
 * @param catalogo Catálogo disponible para seleccionar productos.
 * @param pedidosPendientes Cola donde se almacenará el pedido.
 * @param siguienteFolio Número que se utilizará como folio.
 *
 * @par Glosario de registrarPedido()
 * - queue<Pedido>&: referencia a la cola real de pedidos.
 * - int&: referencia a un entero que puede ser modificado.
 * - static_cast<int>(): conversión explícita a tipo int.
 * - push_back(): agrega un elemento al final de un vector.
 * - ->: accede a un miembro mediante un puntero.
 * - push(): agrega un elemento al final de una queue.
 * - ++: incrementa una variable en una unidad.
 */
void registrarPedido(const vector<Producto>& catalogo,
                     queue<Pedido>& pedidosPendientes, int& siguienteFolio) {

    /* Crea un objeto vacío para construir el nuevo pedido. */
    Pedido nuevoPedido;

    /* Asigna al pedido el folio consecutivo actual. */
    nuevoPedido.folio = siguienteFolio;

    /* Solicita y guarda el nombre del cliente. */
    nuevoPedido.cliente = leerTexto("Nombre del cliente: ");

    /* Inicializa el total del pedido en cero. */
    nuevoPedido.total = 0.0;

    /* Controla si el usuario quiere seguir agregando productos. */
    int agregarOtro = 1;

    /* Repite mientras la opción sea 1. */
    while (agregarOtro == 1) {

        /* Muestra al usuario todos los productos disponibles. */
        mostrarCatalogo(catalogo);

        /*
         * Solicita un ID válido.
         * catalogo.size() devuelve size_t, por eso se convierte a int.
         */
        const int id = leerEntero("Selecciona el ID del producto: ", 1,
                                  static_cast<int>(catalogo.size()));

        /* Solicita una cantidad entre 1 y 50 unidades. */
        const int cantidad = leerEntero("Cantidad: ", 1, 50);

        /* Busca el producto correspondiente al ID seleccionado. */
        const Producto* seleccionado = buscarProducto(catalogo, id);

        /* Comprueba que la búsqueda haya encontrado un producto. */
        if (seleccionado != nullptr) {

            /*
             * Agrega al vector de detalles una copia del producto
             * junto con la cantidad solicitada.
             */
            nuevoPedido.productos.push_back({*seleccionado, cantidad});

            /* Suma el subtotal del producto al total del pedido. */
            nuevoPedido.total += seleccionado->precio * cantidad;

            /* Confirma que el producto se agregó. */
            cout << "Producto agregado correctamente.\n";
        }

        /* Pregunta si desea agregar otro producto. */
        agregarOtro = leerEntero(
            "¿Agregar otro producto? (1 = Si, 0 = No): ", 0, 1
        );
    }

    /* Inserta el pedido completo al final de la cola FIFO. */
    pedidosPendientes.push(nuevoPedido);

    /* Incrementa el folio para que el siguiente pedido sea diferente. */
    ++siguienteFolio;

    /* Confirma el registro del pedido. */
    cout << "\nPedido registrado con exito.\n";

    /* Muestra en pantalla el pedido recién registrado. */
    mostrarPedido(nuevoPedido);
}


/**
 * @brief Consulta todos los pedidos pendientes sin modificar la cola original.
 *
 * @details
 * La cola se recibe por valor, por lo que la función trabaja con una copia.
 * Esto permite utilizar pop() para recorrerla sin eliminar los pedidos reales.
 *
 * @param pedidosPendientes Copia de la cola de pedidos.
 *
 * @par Glosario de consultarPedidos()
 * - paso por valor: crea una copia independiente del argumento.
 * - empty(): indica si la cola está vacía.
 * - size(): devuelve la cantidad de elementos.
 * - front(): obtiene el primer elemento de la cola.
 * - pop(): elimina el primer elemento de la cola.
 * - FIFO: First In, First Out; primero en entrar, primero en salir.
 */
void consultarPedidos(queue<Pedido> pedidosPendientes) {

    /* Comprueba si la copia de la cola está vacía. */
    if (pedidosPendientes.empty()) {

        /* Informa que no existen pedidos pendientes. */
        cout << "\nNo hay pedidos pendientes.\n";

        /* Termina la función inmediatamente. */
        return;
    }

    /* Imprime el encabezado de la sección. */
    cout << "\n========== PEDIDOS PENDIENTES ==========\n";

    /* Muestra cuántos pedidos están esperando. */
    cout << "Total en espera: " << pedidosPendientes.size() << '\n';

    /* Recorre la copia de la cola hasta dejarla vacía. */
    while (!pedidosPendientes.empty()) {

        /* Muestra el pedido ubicado al frente de la cola. */
        mostrarPedido(pedidosPendientes.front());

        /*
         * Elimina el elemento frontal de la COPIA.
         * La cola original no se modifica.
         */
        pedidosPendientes.pop();
    }
}


/**
 * @brief Atiende el siguiente pedido respetando el orden FIFO.
 *
 * @param pedidosPendientes Referencia a la cola original.
 * @param pedidosAtendidos Contador de pedidos ya atendidos.
 * @param ingresosTotales Acumulador de ingresos obtenidos.
 *
 * @par Glosario de atenderPedido()
 * - referencia &: permite modificar la variable original.
 * - front(): obtiene el pedido más antiguo.
 * - pop(): elimina el pedido frontal de la cola.
 * - +=: suma un valor a una variable existente.
 * - const: evita modificar accidentalmente el pedido copiado.
 */
void atenderPedido(queue<Pedido>& pedidosPendientes, int& pedidosAtendidos,
                   double& ingresosTotales) {

    /* Comprueba si existen pedidos para atender. */
    if (pedidosPendientes.empty()) {

        /* Informa al usuario que la cola está vacía. */
        cout << "\nNo hay pedidos para atender.\n";

        /* Termina la función. */
        return;
    }

    /* Copia el pedido que se encuentra al frente de la cola. */
    const Pedido atendido = pedidosPendientes.front();

    /* Elimina ese pedido de la cola original. */
    pedidosPendientes.pop();

    /* Incrementa el contador de pedidos atendidos. */
    ++pedidosAtendidos;

    /* Suma el total del pedido a los ingresos del día. */
    ingresosTotales += atendido.total;

    /* Muestra un mensaje de confirmación. */
    cout << "\nPedido atendido y entregado:\n";

    /* Imprime la información del pedido atendido. */
    mostrarPedido(atendido);
}


/**
 * @brief Muestra un resumen general del día.
 *
 * @param pedidosPendientes Cola actual de pedidos pendientes.
 * @param pedidosAtendidos Número de pedidos atendidos.
 * @param ingresosTotales Dinero acumulado por los pedidos atendidos.
 *
 * @par Glosario de mostrarResumen()
 * - const queue<Pedido>&: referencia de solo lectura a la cola.
 * - size(): devuelve la cantidad de pedidos pendientes.
 * - fixed: usa formato decimal fijo.
 * - setprecision(2): muestra dos decimales.
 */
void mostrarResumen(const queue<Pedido>& pedidosPendientes,
                    int pedidosAtendidos, double ingresosTotales) {

    /* Imprime el encabezado del resumen. */
    cout << "\n========== RESUMEN DEL DIA ==========\n";

    /* Imprime cuántos pedidos ya se atendieron. */
    cout << "Pedidos atendidos:  " << pedidosAtendidos << '\n';

    /* Imprime cuántos pedidos siguen en espera. */
    cout << "Pedidos pendientes: " << pedidosPendientes.size() << '\n';

    /* Imprime los ingresos acumulados con dos decimales. */
    cout << "Ingresos obtenidos: $" << fixed << setprecision(2)
         << ingresosTotales << '\n';
}


/**
 * @brief Función principal y punto de inicio del programa.
 *
 * @return 0 si el programa finaliza correctamente.
 *
 * @par Glosario de main()
 * - main(): punto de entrada de un programa C++.
 * - const vector: colección que no puede modificarse después de crearse.
 * - queue: cola FIFO.
 * - do...while: repite el menú y evalúa la condición al final.
 * - switch: selecciona un bloque según el valor de una variable.
 * - case: opción específica dentro de switch.
 * - break: finaliza un case y evita pasar al siguiente.
 * - return 0: indica finalización correcta del programa.
 */
int main() {

    /*
     * Primera estructura de datos:
     * vector que almacena los productos disponibles.
     */
    const vector<Producto> catalogo = {

        /* Producto 1: id, nombre y precio. */
        {1, "Pastel de chocolate", 350.00},

        /* Producto 2: id, nombre y precio. */
        {2, "Pastel de tres leches", 380.00},

        /* Producto 3: id, nombre y precio. */
        {3, "Caja de 6 cupcakes", 180.00},

        /* Producto 4: id, nombre y precio. */
        {4, "Docena de galletas", 150.00},

        /* Producto 5: id, nombre y precio. */
        {5, "Pay de queso", 290.00}
    };

    /*
     * Segunda estructura de datos:
     * queue que respeta el orden en que llegan los pedidos.
     */
    queue<Pedido> pedidosPendientes;

    /* Folio inicial para el primer pedido registrado. */
    int siguienteFolio = 1001;

    /* Contador de pedidos que ya fueron atendidos. */
    int pedidosAtendidos = 0;

    /* Acumulador del dinero generado por pedidos atendidos. */
    double ingresosTotales = 0.0;

    /* Variable donde se guardará la opción elegida en el menú. */
    int opcion;

    /* Imprime la línea superior del encabezado. */
    cout << "============================================\n";

    /* Imprime el nombre del sistema. */
    cout << "   REPOSTERIA DULCE ENCANTO - PEDIDOS\n";

    /* Imprime la línea inferior del encabezado. */
    cout << "============================================\n";

    /*
     * El menú se ejecuta al menos una vez y continúa
     * hasta que el usuario seleccione la opción 0.
     */
    do {

        /* Imprime todas las opciones disponibles. */
        cout << "\n1. Ver catalogo\n"
             << "2. Registrar pedido\n"
             << "3. Consultar pedidos pendientes\n"
             << "4. Atender siguiente pedido\n"
             << "5. Ver resumen del dia\n"
             << "0. Salir\n";

        /* Solicita una opción válida entre 0 y 5. */
        opcion = leerEntero("Elige una opcion: ", 0, 5);

        /* Evalúa qué acción ejecutar según la opción elegida. */
        switch (opcion) {

            /* Opción 1: mostrar catálogo. */
            case 1:

                /* Llama a la función que imprime el catálogo. */
                mostrarCatalogo(catalogo);

                /* Finaliza este case. */
                break;

            /* Opción 2: registrar pedido. */
            case 2:

                /* Registra un pedido y lo agrega a la cola. */
                registrarPedido(catalogo, pedidosPendientes, siguienteFolio);

                /* Finaliza este case. */
                break;

            /* Opción 3: consultar pedidos pendientes. */
            case 3:

                /* Muestra una copia de la cola de pedidos. */
                consultarPedidos(pedidosPendientes);

                /* Finaliza este case. */
                break;

            /* Opción 4: atender el siguiente pedido. */
            case 4:

                /*
                 * Atiende el primer pedido y actualiza
                 * contador e ingresos.
                 */
                atenderPedido(
                    pedidosPendientes,
                    pedidosAtendidos,
                    ingresosTotales
                );

                /* Finaliza este case. */
                break;

            /* Opción 5: mostrar resumen del día. */
            case 5:

                /* Imprime pedidos e ingresos. */
                mostrarResumen(
                    pedidosPendientes,
                    pedidosAtendidos,
                    ingresosTotales
                );

                /* Finaliza este case. */
                break;

            /* Opción 0: salir del sistema. */
            case 0:

                /* Muestra el mensaje de despedida. */
                cout << "\nGracias por usar el sistema. ¡Hasta pronto!\n";

                /* Finaliza este case. */
                break;

            /*
             * Caso de respaldo.
             * La validación de leerEntero impide llegar normalmente aquí.
             */
            default:

                /* No realiza ninguna operación. */
                break;
        }

    /* Repite mientras la opción elegida sea diferente de 0. */
    } while (opcion != 0);

    /* Indica al sistema operativo que el programa terminó correctamente. */
    return 0;
}


/**
 * @page glosario_cpp Glosario general del archivo C++
 *
 * @section glosario_tipos Tipos y estructuras
 *
 * - **int:** número entero.
 * - **double:** número decimal.
 * - **string:** cadena de texto.
 * - **struct:** tipo definido por el programador que agrupa datos.
 * - **Producto:** estructura con id, nombre y precio.
 * - **DetallePedido:** estructura con un Producto y una cantidad.
 * - **Pedido:** estructura con folio, cliente, productos y total.
 *
 * @section glosario_contenedores Contenedores
 *
 * - **vector:** colección dinámica que permite almacenar varios elementos.
 * - **queue:** cola que trabaja bajo la regla FIFO.
 * - **FIFO:** First In, First Out; primero en entrar, primero en salir.
 *
 * @section glosario_referencias Referencias y punteros
 *
 * - **& en parámetros:** permite trabajar con la variable original sin copiarla.
 * - **const &:** referencia que no permite modificar el objeto.
 * - **puntero:** variable que guarda una dirección de memoria.
 * - **nullptr:** puntero que no apunta a ningún objeto válido.
 * - **->:** operador para acceder a miembros mediante un puntero.
 *
 * @section glosario_vector Operaciones de vector
 *
 * - **push_back():** agrega un elemento al final.
 * - **size():** devuelve la cantidad de elementos.
 *
 * @section glosario_queue Operaciones de queue
 *
 * - **push():** agrega un elemento al final.
 * - **front():** obtiene el elemento del frente.
 * - **pop():** elimina el elemento del frente.
 * - **empty():** indica si la cola está vacía.
 * - **size():** devuelve la cantidad de elementos.
 *
 * @section glosario_io Entrada y salida
 *
 * - **cin:** entrada estándar desde teclado.
 * - **cout:** salida estándar hacia consola.
 * - **getline():** lee una línea completa de texto.
 * - **cin.clear():** limpia un error de entrada.
 * - **cin.ignore():** descarta caracteres del buffer.
 *
 * @section glosario_formato Formato
 *
 * - **setw():** establece ancho de impresión.
 * - **left:** alinea texto a la izquierda.
 * - **fixed:** usa notación decimal fija.
 * - **setprecision(2):** muestra dos decimales.
 *
 * @section glosario_control Control de flujo
 *
 * - **if:** ejecuta código cuando una condición es verdadera.
 * - **while:** repite código mientras una condición sea verdadera.
 * - **do...while:** ejecuta primero y evalúa la condición después.
 * - **for:** permite recorrer una secuencia.
 * - **switch:** selecciona entre varias opciones.
 * - **case:** representa una opción de switch.
 * - **break:** finaliza un case.
 * - **return:** termina una función y opcionalmente devuelve un valor.
 *
 * @section glosario_operadores Operadores importantes
 *
 * - **==:** compara igualdad.
 * - **!=:** compara diferencia.
 * - **&&:** AND lógico.
 * - **+=:** suma y asigna.
 * - **++:** incrementa en uno.
 * - **\*:** multiplicación; también puede declarar/desreferenciar punteros según el contexto.
 *
 * @section glosario_funciones Funciones del programa
 *
 * - **leerEntero():** valida números enteros.
 * - **leerTexto():** valida texto no vacío.
 * - **mostrarCatalogo():** imprime los productos.
 * - **buscarProducto():** localiza un producto por id.
 * - **mostrarPedido():** imprime un pedido completo.
 * - **registrarPedido():** crea un pedido y lo encola.
 * - **consultarPedidos():** muestra la cola sin alterar la original.
 * - **atenderPedido():** elimina y procesa el pedido más antiguo.
 * - **mostrarResumen():** presenta pedidos e ingresos.
 * - **main():** controla el menú principal.
 */
