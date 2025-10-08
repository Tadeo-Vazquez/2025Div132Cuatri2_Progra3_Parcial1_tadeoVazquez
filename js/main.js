// ----------------------------CREACION E INICIALIZACION DE LAS VARIABLES A USAR---------------------------- //
// creo el array de frutas con sus valores
const frutas = [
            { id: 1, nombre: "manzana", precio: 350, ruta: "img/manzana.jpg" },
            { id: 2, nombre: "banana", precio: 280, ruta: "img/banana.jpg" },
            { id: 3, nombre: "pera", precio: 320, ruta: "img/pera.jpg" },
            { id: 4, nombre: "naranja", precio: 300, ruta: "img/naranja.jpg" },
            { id: 5, nombre: "pomelo-amarillo", precio: 400, ruta: "img/pomelo-amarillo.jpg" },
            { id: 6, nombre: "frutilla", precio: 500, ruta: "img/frutilla.jpg" },
            { id: 7, nombre: "mandarina", precio: 450, ruta: "img/mandarina.jpg" },
            { id: 8, nombre: "sandía", precio: 600, ruta: "img/sandia.jpg" },
            { id: 9, nombre: "arandano", precio: 550, ruta: "img/arandano.jpg" },
            { id: 10, nombre: "kiwi", precio: 480, ruta: "img/kiwi.jpg" },
            { id: 11, nombre: "pomelo-rojo", precio: 700, ruta: "img/pomelo-rojo.jpg" },
            { id: 12, nombre: "ananá", precio: 650, ruta: "img/anana.jpg" },
            { id: 13, nombre: "frambuesa", precio: 250, ruta: "img/frambuesa.png" }
];
// creo el objeto alumno con mis datos
const alumno = {
    dni : 47155718,
    nombre : "Tadeo",
    apellido : "Vázquez"
}
// inicializo el carrito vacío
let carrito = [];
// inicializo todas las variables que indican algun elemento del html para luego injectarle codigo
let contenedorFrutas = document.getElementById("contenedorFrutas");
let contenedorTituloFrutas = document.getElementById("contenedorTituloFrutas");
let barraBusqueda = document.getElementById("barraBusqueda");
let contenedorCarrito = document.getElementById("contenedorCarrito");
let contenedorDatosAlumno = document.getElementById("contenedorDatosAlumno");
let contadorCarrito = document.getElementById("contadorCarrito");
let contenedorBotonesOrden = document.getElementById("contenedorBotonesOrden")

// ----------------------------VERIFICACION DE POSIBLES OBJETOS EN EL LOCAL STORAGE ---------------------------- //
// verifico si existe un carrito en el local storage, si no existe lo seteo y si existe se lo asigno al carrito inicializado vacio anteriormente
if (localStorage.getItem("carrito")){
    carrito = JSON.parse(localStorage.getItem("carrito"));
    // si el carrito tiene uno o mas productos al traerlo del local storage, lo muestro
    if (carrito.length > 0) {
        mostrarCarrito();
    }
}else{
    carrito = []
    localStorage.setItem("carrito",JSON.stringify(carrito))
}

// ----------------------------FUNCIONES---------------------------- //
// en esta funcion hago un console log con f string , mostrando nombre completo del alumno y luego creo una variable con un codigo html en un string,
// para luego insertarlo en el contenedor de los datos del alumno situado en el nav
function imprimirDatosAlumno(){
    console.log(`Alumno: ${alumno.apellido} ${alumno.nombre}`);
    const datosAlumnos = `<span>${alumno.apellido} ${alumno.nombre}</span>`
    contenedorDatosAlumno.innerHTML = datosAlumnos 
}

// aca inicializo un string vacio para luego usar un forEach de los productos pasados por parametro para que por cada uno se le sume al string un codigo html predefinido y personalizado
// con los datos de cada producto. Antes de eso, le agrego un titulo y dos botones, tambien en formato html.
// por ultimo le inserto esta cadena con codigo en html, al contenedor de frutas.
function mostrarProductos(productos){
    let cartaProducto = ""
    contenedorTituloFrutas.innerHTML = `<h3 id="tituloFrutas">Nuestras frutas</h3>`
    contenedorBotonesOrden.innerHTML = `<button onclick="ordenarPorNombre()">Ordenar por nombre</button>
                                        <button onclick="ordenarPorPrecio()">Ordenar por precio</button>`
    productos.forEach(producto => {
        cartaProducto += `  <div class="cardProducto">
                                <img src="${producto.ruta}" alt="${producto.nombre}">
                                <h3>${producto.nombre}</h3>
                                <p>$ ${producto.precio}</p>
                                <button onclick="agregarACarrito(${producto.id})">Agregar al carrito</button>
                            </div>
                            `
    });
    contenedorFrutas.innerHTML = cartaProducto;
}


// segun la documentacion del metodo .sort vi que tiene que devolver un valor positivo , negativo o 0, para determinar si un elemento es mayor, menor o igual a otro.
// asi que para ordenar por precio ascendente , el valor de cada fruta se resta compara restandose con la otras y dependiendo si da positivo, negativo o 0, el metodo determina si es mayor, menor o igual.
function ordenarPorPrecio(){
    frutas.sort((a, b) => a.precio - b.precio);
    mostrarProductos(frutas)
}

// para Strings es un poco mas complejo por que hay que evaluar que caso es el correcto.
// al comparar dos strings con < > se compara cada letra segun su valor en unicode
// por eso es que hago dos verificaciones, si el nombre del primer producto es menor alfabeticamente, luego si es mayor y sino es que es igual (0)
function ordenarPorNombre(){
    frutas.sort((a, b) => {
        if (a.nombre < b.nombre){return -1}
        if (a.nombre > b.nombre){return 1}
        return 0
    })
    mostrarProductos(frutas)
    
}

// similar al mostrarProductos, en este metodo armo una variable con codigo html en un string para luego injectarlo en el contenedor del carrito
// primero le asigno un titulo al carrito y abro una lista, luego por cada producto del carrito (forEach) le sumo al string un elemento de la lista, personalizado con los datos del producto
// luego del forEach cierro la lista y agrego dos contenedores , con el total del precio del carrito y con el boton de vaciar carrito 
// finalmente hago que cada vez que se llame a esta funcion, se muestre el carrito en forma de tabla en la consola, le inyecto el html al contenedor del carrito y muestro arriba a la derecha la cantidad de productos en el carrito
function mostrarCarrito(){
    let cartaCarrito = `<h3>Carrito</h3>
                    <ul>`
    carrito.forEach((producto, indice) => {
        cartaCarrito += `  <li class="bloque-item">
                                <p class="nombre-item">${producto.nombre} - ${producto.precio}$</p>
                                <button class="boton-eliminar" onclick="eliminarElemento(${indice})">Eliminar</button>
                            </li>
                            `
    });
    cartaCarrito += `</ul>
                    <section id="contenedorTotalCarrito">
                    <p id="totalCarrito">Total: $${calcularTotalCarrito()}</p>
                    </section>
                    <section id="contenedorVaciarCarrito">
                    <button class="boton-vaciar" onclick="vaciarCarrito()">Vaciar Carrito</button>
                    </section>
                    `

    console.table(carrito)
    contenedorCarrito.innerHTML = cartaCarrito;
    mostrarContadorCarrito()
}

// cuando el usuario escribe algo en la barra de búsqueda, agarro ese valor con un .value a la barra de busqueda
// luego filtro el array de frutas y me quedo solo con las que incluyan ese texto en su nombre
// después muestro esas frutas filtradas en el contenedor de las frutas
function filtrarProductos(){
    let valorBusqueda = barraBusqueda.value;
    let productosFiltrados = frutas.filter(fruta => fruta.nombre.includes(valorBusqueda))
    mostrarProductos(productosFiltrados)
}
// gracias a este event listener es que se cuando se escribe algo en la barra de busqueda, para ejecutar la funcion de filtrado
barraBusqueda.addEventListener("keyup", filtrarProductos)

// recorro el carrito con reduce, sumando todos los precios de los productos
// y devuelvo el total acumulado (el precio total del carrito).
// inicializo el acumulador en 0.
// similar a inicializar un acumulador en 0 y luego hacer un forEach y por cada producto, sumo el valor de estos al acumulador y lo retorno
function calcularTotalCarrito(){
    return carrito.reduce((acum, prod) => acum + prod.precio, 0);
}

// borro todos los productos del carrito (lo dejo vacío)
// vacio tambien el innerHtml del contenedor para limpiarlo de la pantalla
// luego actualizo el localStorage con el carrito recien vaciado
// y por ultimo actualizo el contador del carrito arriba a la derecha
function vaciarCarrito(){
    carrito = []
    contenedorCarrito.innerHTML = ""
    localStorage.setItem("carrito",JSON.stringify(carrito))
    mostrarContadorCarrito()
}

// elimino con un splice el elemento en el indice dado por parametro y luego segun si el carrito tiene o no productos, lo muestro o lo vacio para limpiarlo de la pantalla
// y luego, nuevamente actualizamos el local storage por la modificacion del elemento borrado 
function eliminarElemento(indice){
    carrito.splice(indice,1);
    carrito.length === 0 ? vaciarCarrito() : mostrarCarrito()
    
    localStorage.setItem("carrito",JSON.stringify(carrito))
}

// busco con un find, la fruta con el id que coincida al pasado por parametro y luego se lo pusheo al carrito
// nuevamente actualizamos el local storage por el producto que se agrego y finalmente mostramos el carrito modificado
function agregarACarrito(id){
    let productoAgregar = frutas.find(fruta => fruta.id === id);
    carrito.push(productoAgregar);
    
    localStorage.setItem("carrito",JSON.stringify(carrito))
    mostrarCarrito()
}

// inyecto en el contador de productos del carrito, situado en el header, un span con la cantidad de productos del carrito, averiguado con el length del mismo
function mostrarContadorCarrito(){
    contadorCarrito.innerHTML =  `<span>Carrito: ${carrito.length} Productos</span>`
}

// funcion que se ejecuta al iniciar la pagina, ejecutando las funciones esenciales de la misma.
// en este caso los datos del alumno en el nav y los productos de la tienda
function init(){
    imprimirDatosAlumno()
    mostrarProductos(frutas)
}

init()