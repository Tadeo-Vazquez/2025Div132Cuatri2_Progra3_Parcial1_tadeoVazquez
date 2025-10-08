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

const alumno = {
    dni : 47155718,
    nombre : "Tadeo",
    apellido : "Vázquez"
}

let carrito = [];

let contenedorFrutas = document.getElementById("contenedorFrutas");
let contenedorTituloFrutas = document.getElementById("contenedorTituloFrutas");
let barraBusqueda = document.getElementById("barraBusqueda");
let contenedorCarrito = document.getElementById("contenedorCarrito");
let contenedorDatosAlumno = document.getElementById("contenedorDatosAlumno");
let contadorCarrito = document.getElementById("contadorCarrito");
let contenedorBotonesOrden = document.getElementById("contenedorBotonesOrden")

if (localStorage.getItem("carrito")){
    carrito = JSON.parse(localStorage.getItem("carrito"));
}else{
    carrito = []
    localStorage.setItem("carrito",JSON.stringify(carrito))
}
if (carrito.length > 0) {
    mostrarCarrito();
}

function imprimirDatosAlumno(){
    console.log(`Alumno: ${alumno.apellido} ${alumno.nombre}`);
    const datosAlumnos = `<span>${alumno.apellido} ${alumno.nombre}</span>`
    contenedorDatosAlumno.innerHTML = datosAlumnos 
}



function mostrarProductos(productos, contenedor){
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
    contenedor.innerHTML = cartaProducto;
}

function ordenarPorNombre(){
    frutas.sort((a, b) => a.nombre.localeCompare(b.nombre));
    mostrarProductos(frutas, contenedorFrutas)
}

function ordenarPorPrecio(){
    frutas.sort((a, b) => a.precio - b.precio);
    mostrarProductos(frutas, contenedorFrutas)
}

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

function filtrarProductos(){
    let valorBusqueda = barraBusqueda.value;
    let productosFiltrados = frutas.filter(fruta => fruta.nombre.includes(valorBusqueda))
    mostrarProductos(productosFiltrados, contenedorFrutas)
}
barraBusqueda.addEventListener("keyup", filtrarProductos)


function calcularTotalCarrito(){
    return carrito.reduce((acum, prod) => acum + prod.precio, 0);
}
function vaciarCarrito(){
    carrito = []
    contenedorCarrito.innerHTML = ""
    localStorage.setItem("carrito",JSON.stringify(carrito))
    mostrarContadorCarrito()
}
function eliminarElemento(indice){
    carrito.splice(indice,1);
    carrito.length === 0 ? vaciarCarrito() : mostrarCarrito()
    
    localStorage.setItem("carrito",JSON.stringify(carrito))
}

function agregarACarrito(id){
    let productoAgregar = frutas.find(fruta => fruta.id === id);
    carrito.push(productoAgregar);
    
    localStorage.setItem("carrito",JSON.stringify(carrito))
    mostrarCarrito()
}

function mostrarContadorCarrito(){
    contadorCarrito.innerHTML =  `<span>Carrito: ${carrito.length} Productos</span>`
}




function init(){
    imprimirDatosAlumno()
    mostrarProductos(frutas,contenedorFrutas)
}

init()