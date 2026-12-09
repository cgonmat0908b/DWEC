// =====================================================================
//  metodos.js  -  Utilidades generales para el examen (Tema 3)
//
//  Uso:   <script src="metodos.js"></script>
//         (ponlo ANTES de tu propio <script>)
//
//  Son funciones globales sencillas: se llaman directamente por su nombre.
//  CUIDADO con los nombres: si en tu script declaras con let/const algo
//  que se llame igual que una de estas funciones, el navegador da el
//  error "has already been declared". Usa otro nombre.
//
//  Índice:  1. Pedir datos con prompt      5. Fechas
//           2. Texto                        6. Página (DOM)
//           3. Arrays                       7. Ventana, URL y temporizador
//           4. Números (formato y bases)
// =====================================================================


// ---------------------------------------------------------------------
// 1. PEDIR DATOS CON PROMPT
//    prompt() devuelve SIEMPRE texto, o null si se pulsa Cancelar.
//    Ojo: Number(null) vale 0, así que hay que mirar el null antes.
//    Estas funciones repiten la pregunta hasta que el dato sea válido
//    y devuelven null si el usuario cancela.
// ---------------------------------------------------------------------

// Convierte un texto a número aceptando coma o punto decimal.
// Devuelve NaN si no es un número (también si está vacío).
//   aNumero("3,5") -> 3.5     aNumero("abc") -> NaN     aNumero("") -> NaN
function aNumero(texto) {
    if (typeof texto !== "string" && typeof texto !== "number") return NaN;
    let t = String(texto).trim();
    if (!/^[+-]?(\d+([.,]\d+)?|[.,]\d+)$/.test(t)) return NaN;
    return Number(t.replace(",", "."));
}

// Pide un texto que no esté vacío (se quitan los espacios de los lados).
//   let nombre = pedirTexto("¿Cómo te llamas?");
//   if (nombre === null) { alert("Cancelado"); return; }
function pedirTexto(mensaje) {
    while (true) {
        let t = prompt(mensaje);
        if (t === null) return null;
        t = t.trim();
        if (t.length > 0) return t;
    }
}

// Pide un número (admite coma decimal). min y max son opcionales.
//   let n = pedirNumero("Número entre 0 y 10:", 0, 10);
function pedirNumero(mensaje, min, max) {
    while (true) {
        let t = prompt(mensaje);
        if (t === null) return null;
        let n = aNumero(t);
        if (isNaN(n)) continue;
        if (min !== undefined && n < min) continue;
        if (max !== undefined && n > max) continue;
        return n;
    }
}

// Igual que pedirNumero pero solo acepta enteros.
//   let edad = pedirEntero("Edad:", 0, 120);
function pedirEntero(mensaje, min, max) {
    while (true) {
        let n = pedirNumero(mensaje, min, max);
        if (n === null) return null;
        if (Number.isInteger(n)) return n;
    }
}

// Pide una fecha en formato dd/mm/aaaa y devuelve un objeto Date (o null).
//   let f = pedirFecha("Fecha de nacimiento (dd/mm/aaaa):");
function pedirFecha(mensaje) {
    while (true) {
        let t = prompt(mensaje);
        if (t === null) return null;
        let f = parsearFecha(t);
        if (f !== null) return f;
    }
}


// ---------------------------------------------------------------------
// 2. TEXTO
// ---------------------------------------------------------------------

// Primera letra en mayúscula y el resto en minúscula.
//   capitalizar("hOLA mundo") -> "Hola mundo"
function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

// Primera letra de CADA palabra en mayúscula.
//   capitalizarPalabras("juan pérez LÓPEZ") -> "Juan Pérez López"
function capitalizarPalabras(texto) {
    return texto.toLowerCase().split(" ").map(function (palabra) {
        return palabra.charAt(0).toUpperCase() + palabra.slice(1);
    }).join(" ");
}

// Quita las tildes y diéresis (la ñ pasa a n).
//   quitarTildes("Canción Pingüino") -> "Cancion Pinguino"
function quitarTildes(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Da la vuelta al texto.
//   invertir("hola") -> "aloh"
function invertir(texto) {
    return [...texto].reverse().join("");
}

// true si se lee igual al derecho y al revés (ignora tildes, mayúsculas,
// espacios y signos).
//   esPalindromo("Dábale arroz a la zorra el abad") -> true
function esPalindromo(texto) {
    let limpio = quitarTildes(texto).toLowerCase().replace(/[^a-z0-9]/g, "");
    return limpio.length > 0 && limpio === invertir(limpio);
}

// Cuántas veces aparece un trozo dentro de un texto (sin solapar).
//   contarApariciones("banana", "an") -> 2
//   contarApariciones("Hola hola", "hola", true) -> 2   (ignora mayúsculas)
function contarApariciones(texto, trozo, ignorarMayusculas) {
    if (trozo === "") return 0;
    if (ignorarMayusculas) {
        texto = texto.toLowerCase();
        trozo = trozo.toLowerCase();
    }
    return texto.split(trozo).length - 1;
}

// Cuenta las vocales (con o sin tilde).
//   contarVocales("Murciélago") -> 5
function contarVocales(texto) {
    let vocales = quitarTildes(texto).toLowerCase().match(/[aeiou]/g);
    return vocales === null ? 0 : vocales.length;
}

// Cuenta las palabras (separadas por uno o más espacios).
//   contarPalabras("  uno   dos tres ") -> 3
function contarPalabras(texto) {
    texto = texto.trim();
    return texto === "" ? 0 : texto.split(/\s+/).length;
}

// Corta el texto si pasa de max caracteres y añade "...".
//   truncar("Desarrollo web", 10) -> "Desarrollo..."
function truncar(texto, max) {
    return texto.length <= max ? texto : texto.slice(0, max) + "...";
}

// Rellena por la izquierda hasta alcanzar la longitud indicada.
//   rellenarIzquierda(7, 2) -> "07"        rellenarIzquierda(5, 4, "*") -> "***5"
function rellenarIzquierda(valor, longitud, relleno = "0") {
    return String(valor).padStart(longitud, relleno);
}

// Cambia & < > " ' por sus códigos HTML. Úsalo antes de meter texto escrito
// por el usuario dentro de un innerHTML.
//   escaparHTML("<b>hola</b>") -> "&lt;b&gt;hola&lt;/b&gt;"
function escaparHTML(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}


// ---------------------------------------------------------------------
// 3. ARRAYS
//    sumar / media / maximo / minimo convierten cada elemento con Number(),
//    así que también valen para arrays de textos numéricos: ["1", "2"].
// ---------------------------------------------------------------------

// Suma de todos los elementos (array vacío -> 0).
//   sumar([1, 2, 3]) -> 6
function sumar(array) {
    return array.reduce(function (acumulado, n) {
        return acumulado + Number(n);
    }, 0);
}

// Media aritmética (array vacío -> NaN).
//   media([2, 4, 9]) -> 5
function media(array) {
    return array.length === 0 ? NaN : sumar(array) / array.length;
}

// Mayor y menor (array vacío -> NaN).
//   maximo([3, 9, 2]) -> 9      minimo([3, 9, 2]) -> 2
function maximo(array) {
    return array.length === 0 ? NaN : Math.max(...array);
}
function minimo(array) {
    return array.length === 0 ? NaN : Math.min(...array);
}

// Devuelve una COPIA ordenada de menor a mayor (o al revés con true).
// Ojo: array.sort() sin función ordena como TEXTO: [10, 9, 1] -> [1, 10, 9].
//   ordenarNumeros([10, 9, 1]) -> [1, 9, 10]
//   ordenarNumeros([10, 9, 1], true) -> [10, 9, 1]
function ordenarNumeros(array, descendente) {
    return [...array].sort(function (a, b) {
        return descendente ? b - a : a - b;
    });
}

// Quita los elementos repetidos.
//   sinRepetidos([1, 2, 2, 3, 1]) -> [1, 2, 3]
function sinRepetidos(array) {
    return [...new Set(array)];
}

// Crea el array [inicio, inicio+1, ..., fin].
//   rango(3, 6) -> [3, 4, 5, 6]
function rango(inicio, fin) {
    let resultado = [];
    for (let i = inicio; i <= fin; i++) {
        resultado.push(i);
    }
    return resultado;
}

// Un elemento al azar del array (array vacío -> undefined).
//   elementoAleatorio(["rojo", "verde", "azul"])
function elementoAleatorio(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Copia del array con los elementos en orden aleatorio.
//   mezclar([1, 2, 3, 4])
function mezclar(array) {
    let copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let auxiliar = copia[i];
        copia[i] = copia[j];
        copia[j] = auxiliar;
    }
    return copia;
}


// ---------------------------------------------------------------------
// 4. NÚMEROS (FORMATO Y BASES)
// ---------------------------------------------------------------------

// Número con coma decimal y un número fijo de decimales (por defecto 2).
// Con es-ES, los números de 4 cifras no llevan punto de millar.
//   formatearNumero(3.14159) -> "3,14"
//   formatearNumero(1234.5)  -> "1234,50"       formatearNumero(12345.5) -> "12.345,50"
function formatearNumero(numero, decimales = 2) {
    return numero.toLocaleString("es-ES", {
        minimumFractionDigits: decimales,
        maximumFractionDigits: decimales
    });
}

// Importe en euros (el espacio antes del € es un espacio duro).
//   formatearEuros(1234.5) -> "1234,50 €"
function formatearEuros(numero) {
    return numero.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

// De número a texto en binario / hexadecimal.
//   aBinario(10) -> "1010"        aHexadecimal(255) -> "FF"
function aBinario(numero) {
    return numero.toString(2);
}
function aHexadecimal(numero) {
    return numero.toString(16).toUpperCase();
}

// De texto en otra base (2 a 36) a número decimal (NaN si no vale).
//   desdeBase("1010", 2) -> 10        desdeBase("FF", 16) -> 255
function desdeBase(texto, base) {
    return parseInt(texto, base);
}


// ---------------------------------------------------------------------
// 5. FECHAS
//    Los meses de Date van de 0 (enero) a 11 (diciembre); aquí, en las
//    funciones propias (diasDelMes), los meses van de 1 a 12.
// ---------------------------------------------------------------------

// Convierte "dd/mm/aaaa" (también vale "dd-mm-aaaa") en un objeto Date.
// Devuelve null si el formato no vale o la fecha no existe (31/02/2024).
//   parsearFecha("25/12/2024") -> Date del 25 de diciembre de 2024
function parsearFecha(texto) {
    if (typeof texto !== "string") return null;
    let partes = texto.trim().match(/^(\d{1,2})[\/-](\d{1,2})[\/-]([1-9]\d{3})$/);
    if (partes === null) return null;
    let dia = Number(partes[1]);
    let mes = Number(partes[2]);
    let anio = Number(partes[3]);
    let fecha = new Date(anio, mes - 1, dia);
    // Si el día no existe, JS "desborda" al mes siguiente: lo detectamos.
    if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) {
        return null;
    }
    return fecha;
}

// Date -> "dd/mm/aaaa" (con ceros). Fecha inválida -> "".
// (toLocaleDateString("es-ES") da "9/12/2024", sin ceros.)
//   formatearFecha(new Date(2024, 11, 9)) -> "09/12/2024"
function formatearFecha(fecha) {
    if (isNaN(fecha.getTime())) return "";
    return rellenarIzquierda(fecha.getDate(), 2) + "/" +
        rellenarIzquierda(fecha.getMonth() + 1, 2) + "/" +
        fecha.getFullYear();
}

// Date -> "dd/mm/aaaa hh:mm:ss".
//   formatearFechaHora(new Date(2024, 11, 9, 8, 5, 3)) -> "09/12/2024 08:05:03"
function formatearFechaHora(fecha) {
    if (isNaN(fecha.getTime())) return "";
    return formatearFecha(fecha) + " " +
        rellenarIzquierda(fecha.getHours(), 2) + ":" +
        rellenarIzquierda(fecha.getMinutes(), 2) + ":" +
        rellenarIzquierda(fecha.getSeconds(), 2);
}

// ¿Es bisiesto el año?
//   esBisiesto(2024) -> true      esBisiesto(1900) -> false
function esBisiesto(anio) {
    return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

// Días que tiene un mes (mes de 1 a 12).
//   diasDelMes(2024, 2) -> 29
function diasDelMes(anio, mes) {
    let dias = [31, esBisiesto(anio) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return dias[mes - 1];
}

// Días de CALENDARIO entre dos fechas (ignora la hora; siempre positivo).
// Es exacto aunque haya cambio de hora de por medio.
//   diferenciaEnDias(new Date(2024, 0, 1), new Date(2024, 2, 1)) -> 60
function diferenciaEnDias(fecha1, fecha2) {
    let a = Date.UTC(fecha1.getFullYear(), fecha1.getMonth(), fecha1.getDate());
    let b = Date.UTC(fecha2.getFullYear(), fecha2.getMonth(), fecha2.getDate());
    return Math.abs(b - a) / 86400000;
}

// Diferencia TOTAL entre dos fechas expresada en cada unidad, solo con
// periodos completos (se redondea hacia abajo). Siempre positiva.
//   let d = diferenciaFechas(fecha1, fecha2);
//   d.milisegundos, d.segundos, d.minutos, d.horas, d.dias
// (aquí "dias" son bloques completos de 24 horas; para días de calendario
//  usa diferenciaEnDias)
function diferenciaFechas(fecha1, fecha2) {
    let ms = Math.abs(fecha2 - fecha1);
    return {
        milisegundos: ms,
        segundos: Math.floor(ms / 1000),
        minutos: Math.floor(ms / (1000 * 60)),
        horas: Math.floor(ms / (1000 * 60 * 60)),
        dias: Math.floor(ms / (1000 * 60 * 60 * 24))
    };
}

// Años cumplidos a día de hoy (o a la fecha "hoy" que se pase).
//   calcularEdad(new Date(2000, 5, 15))
function calcularEdad(nacimiento, hoy = new Date()) {
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    let yaCumplio = hoy.getMonth() > nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() >= nacimiento.getDate());
    return yaCumplio ? edad : edad - 1;
}

// Copia de la fecha con n días más (n negativo = días menos).
// No modifica la fecha original.
//   sumarDias(new Date(2024, 0, 30), 5) -> 4 de febrero de 2024
function sumarDias(fecha, n) {
    let copia = new Date(fecha);
    copia.setDate(copia.getDate() + n);
    return copia;
}

// Nombre del día de la semana y del mes, en español.
//   nombreDia(new Date(2024, 11, 9)) -> "lunes"
//   nombreMes(new Date(2024, 11, 9)) -> "diciembre"
function nombreDia(fecha) {
    let dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    return dias[fecha.getDay()];
}
function nombreMes(fecha) {
    let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
        "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    return meses[fecha.getMonth()];
}


// ---------------------------------------------------------------------
// 6. PÁGINA (DOM)
// ---------------------------------------------------------------------

// Lee el value de un input por su id, sin espacios a los lados (texto).
//   let nombre = leerValor("nombre");
function leerValor(id) {
    let elemento = document.getElementById(id);
    if (elemento === null) {
        console.error("No existe ningún elemento con id '" + id + "'");
        return null;
    }
    return elemento.value.trim();
}

// Escribe HTML dentro del elemento con ese id. Devuelve true si lo encontró.
//   escribir("resultado", "<p>Hola</p>");
function escribir(id, html) {
    let elemento = document.getElementById(id);
    if (elemento === null) {
        console.error("No existe ningún elemento con id '" + id + "'");
        return false;
    }
    elemento.innerHTML = html;
    return true;
}

// Vacía el contenido del elemento con ese id.
//   limpiar("resultado");
function limpiar(id) {
    return escribir(id, "");
}

// Devuelve el HTML de una tabla (los textos se escapan solos).
//   escribir("resultado", crearTabla(["Nombre", "Edad"], [["Ana", 20], ["Luis", 31]]));
function crearTabla(cabeceras, filas) {
    let html = '<table border="1">';
    if (cabeceras.length > 0) {
        html += "<thead><tr>" + cabeceras.map(function (c) {
            return "<th>" + escaparHTML(c) + "</th>";
        }).join("") + "</tr></thead>";
    }
    html += "<tbody>" + filas.map(function (fila) {
        return "<tr>" + fila.map(function (celda) {
            return "<td>" + escaparHTML(celda) + "</td>";
        }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
    return html;
}

// Devuelve el HTML de una lista (<ul>, o <ol> si ordenada es true).
//   escribir("resultado", crearLista(["uno", "dos"]));
function crearLista(elementos, ordenada) {
    let etiqueta = ordenada ? "ol" : "ul";
    return "<" + etiqueta + ">" + elementos.map(function (e) {
        return "<li>" + escaparHTML(e) + "</li>";
    }).join("") + "</" + etiqueta + ">";
}


// ---------------------------------------------------------------------
// 7. VENTANA, URL Y TEMPORIZADOR
// ---------------------------------------------------------------------

// Parámetros de la URL (lo que va detrás del ?) como objeto.
// Con la URL  pagina.html?nombre=Ana&edad=20
//   parametrosURL() -> { nombre: "Ana", edad: "20" }     (los valores son texto)
function parametrosURL() {
    let parametros = {};
    new URLSearchParams(location.search).forEach(function (valor, clave) {
        parametros[clave] = valor;
    });
    return parametros;
}

// Datos básicos de window, location, navigator y screen en un objeto.
//   let info = infoVentana();   info.url, info.idioma, info.anchoVentana ...
function infoVentana() {
    return {
        url: location.href,
        protocolo: location.protocol,
        host: location.host,
        ruta: location.pathname,
        idioma: navigator.language,
        navegador: navigator.userAgent,
        enLinea: navigator.onLine,
        cookiesActivadas: navigator.cookieEnabled,
        anchoVentana: window.innerWidth,
        altoVentana: window.innerHeight,
        anchoPantalla: screen.width,
        altoPantalla: screen.height
    };
}

// Cuenta atrás con setInterval. Llama a cadaSegundo(restantes) al empezar y
// cada segundo, y a alTerminar() al llegar a 0. Devuelve el id del intervalo
// por si hay que pararla antes con clearInterval(id).
//   cuentaAtras(5,
//       function (s) { escribir("reloj", s); },
//       function () { escribir("reloj", "¡Fin!"); });
function cuentaAtras(segundos, cadaSegundo, alTerminar) {
    if (segundos <= 0) {
        if (alTerminar) alTerminar();
        return null;
    }
    let restantes = segundos;
    if (cadaSegundo) cadaSegundo(restantes);
    let id = setInterval(function () {
        restantes--;
        if (cadaSegundo) cadaSegundo(restantes);
        if (restantes <= 0) {
            clearInterval(id);
            if (alTerminar) alTerminar();
        }
    }, 1000);
    return id;
}
