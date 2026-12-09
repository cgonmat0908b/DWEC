// =====================================================================
//  validaciones.js  -  Validaciones sencillas para formularios (Tema 3)
//
//  Uso:   <script src="validaciones.js"></script>
//         (ponlo ANTES de tu propio <script>)
//
//  TODAS las funciones devuelven únicamente true o false (nunca lanzan
//  error ni muestran mensajes): el aviso al usuario lo pones tú.
//
//  Ejemplo:
//      let correo = document.getElementById("correo").value;
//      let edad = document.getElementById("edad").value;
//
//      if (!noVacio(correo) || !esEmail(correo)) {
//          alert("Correo no válido");
//      } else if (!esEntero(edad) || !enRango(edad, 18, 99)) {
//          alert("La edad debe ser un entero entre 18 y 99");
//      } else {
//          // todo correcto
//      }
//
//  Nota: lo que se lee de un input con .value es SIEMPRE texto, y estas
//  funciones esperan ese texto (también aceptan números sueltos).
//  Se quitan los espacios de los lados antes de comprobar, salvo en
//  longitudEntre, coinciden y esContrasenaSegura.
//
//  CUIDADO con los nombres: si en tu script declaras con let/const algo
//  que se llame igual que una de estas funciones, el navegador da el
//  error "has already been declared". Usa otro nombre.
//
//  Índice:  1. Texto            4. Fechas y horas
//           2. Números          5. Contraseñas y campos que deben coincidir
//           3. Formatos         6. Casillas, desplegables y radios
// =====================================================================


// Funciones privadas de apoyo (empiezan por _ para no chocar con las tuyas).

// Devuelve el valor como texto sin espacios a los lados. Si no es ni texto
// ni un número normal (NaN e Infinity cuentan como "no número"), devuelve "".
function _texto(valor) {
    if (typeof valor === "string") return valor.trim();
    if (typeof valor === "number" && isFinite(valor)) return String(valor);
    return "";
}

// Acepta un elemento HTML o su id y devuelve el elemento (o null).
function _elemento(elementoOId) {
    if (typeof elementoOId === "string") return document.getElementById(elementoOId);
    return elementoOId === undefined ? null : elementoOId;
}

// Si el texto es una fecha dd/mm/aaaa que existe de verdad, devuelve
// [dia, mes, anio] como números; si no, null.
function _partesFecha(valor) {
    let partes = _texto(valor).match(/^(\d{1,2})\/(\d{1,2})\/([1-9]\d{3})$/);
    if (partes === null) return null;
    let dia = Number(partes[1]);
    let mes = Number(partes[2]);
    let anio = Number(partes[3]);
    if (mes < 1 || mes > 12 || dia < 1) return null;
    let bisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
    let diasMes = [31, bisiesto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (dia > diasMes[mes - 1]) return null;
    return [dia, mes, anio];
}


// ---------------------------------------------------------------------
// 1. TEXTO
// ---------------------------------------------------------------------

// ¿Hay algo escrito? (los espacios solos no cuentan)
//   noVacio("hola") -> true      noVacio("   ") -> false      noVacio("") -> false
function noVacio(valor) {
    return _texto(valor).length > 0;
}

// Solo letras (con tildes, ñ y ü), sin espacios ni números.
//   soloLetras("Ángel") -> true      soloLetras("Ana María") -> false      soloLetras("R2D2") -> false
function soloLetras(valor) {
    return /^\p{L}+$/u.test(_texto(valor));
}

// Nombre o apellidos: letras separadas por espacios, guiones o apóstrofos.
//   esNombre("Ana María") -> true      esNombre("O'Brien") -> true      esNombre("Ana 2") -> false
function esNombre(valor) {
    return /^\p{L}+(?:[ '-]\p{L}+)*$/u.test(_texto(valor));
}

// Solo letras y números (sin espacios ni símbolos).
//   esAlfanumerico("usuario27") -> true      esAlfanumerico("usuario 27") -> false
function esAlfanumerico(valor) {
    return /^[\p{L}\d]+$/u.test(_texto(valor));
}

// Longitud entre min y max (los dos incluidos). Cuenta el texto tal cual,
// sin quitar espacios. Para "mínimo 5 y sin máximo": longitudEntre(t, 5, Infinity).
//   longitudEntre("hola", 3, 10) -> true      longitudEntre("hi", 3, 10) -> false
function longitudEntre(texto, min, max) {
    return typeof texto === "string" && texto.length >= min && texto.length <= max;
}


// ---------------------------------------------------------------------
// 2. NÚMEROS
// ---------------------------------------------------------------------

// Solo dígitos (0-9), sin signo ni decimales.
//   soloNumeros("12345") -> true      soloNumeros("12.5") -> false      soloNumeros("-3") -> false
function soloNumeros(valor) {
    return /^\d+$/.test(_texto(valor));
}

// Número entero, con signo opcional.
//   esEntero("42") -> true      esEntero("-7") -> true      esEntero("3.5") -> false
function esEntero(valor) {
    return /^[+-]?\d+$/.test(_texto(valor));
}

// Entero mayor que 0.
//   esEnteroPositivo("5") -> true      esEnteroPositivo("0") -> false      esEnteroPositivo("-5") -> false
function esEnteroPositivo(valor) {
    return esEntero(valor) && Number(_texto(valor)) > 0;
}

// Número entero o decimal; el decimal puede llevar coma o punto.
//   esNumero("3,5") -> true      esNumero("3.5") -> true      esNumero("-2") -> true
//   esNumero("3,5,2") -> false   esNumero("abc") -> false     esNumero("") -> false
function esNumero(valor) {
    return /^[+-]?(\d+([.,]\d+)?|[.,]\d+)$/.test(_texto(valor));
}

// Número (con coma o punto) entre min y max, los dos incluidos.
//   enRango("5", 1, 10) -> true      enRango("10,5", 1, 10) -> false      enRango("x", 1, 10) -> false
function enRango(valor, min, max) {
    if (!esNumero(valor)) return false;
    let n = Number(_texto(valor).replace(",", "."));
    return n >= min && n <= max;
}

// Edad razonable: entero entre 0 y 120.
//   esEdad("25") -> true      esEdad("150") -> false      esEdad("2.5") -> false
function esEdad(valor) {
    return esEntero(valor) && enRango(valor, 0, 120);
}


// ---------------------------------------------------------------------
// 3. FORMATOS (email, teléfono, DNI, código postal, URL)
//    Solo comprueban que el FORMATO sea correcto, no que exista de verdad.
// ---------------------------------------------------------------------

// Correo electrónico básico: algo@dominio.ext
//   esEmail("ana@correo.com") -> true      esEmail("ana@correo") -> false      esEmail("ana@@correo.com") -> false
function esEmail(valor) {
    return /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(_texto(valor));
}

// Teléfono español: 9 cifras que empiecen por 6, 7, 8 o 9. Admite prefijo
// +34 o 0034 y espacios, puntos o guiones entre las cifras.
//   esTelefono("612345678") -> true      esTelefono("612 34 56 78") -> true
//   esTelefono("+34 612345678") -> true  esTelefono("512345678") -> false
function esTelefono(valor) {
    let t = _texto(valor).replace(/[\s.-]/g, "");
    return /^(\+34|0034)?[6-9]\d{8}$/.test(t);
}

// DNI español: 8 números + letra, y la letra tiene que corresponder al número
// (admite la letra en minúscula).
//   esDNI("12345678Z") -> true      esDNI("12345678A") -> false      esDNI("1234567Z") -> false
function esDNI(valor) {
    let t = _texto(valor).toUpperCase();
    if (!/^\d{8}[A-Z]$/.test(t)) return false;
    return "TRWAGMYFPDXBNJZSQVHLCKE".charAt(Number(t.slice(0, 8)) % 23) === t.charAt(8);
}

// Código postal español: 5 cifras, y las dos primeras entre 01 y 52 (provincia).
//   esCodigoPostal("30001") -> true      esCodigoPostal("00100") -> false      esCodigoPostal("3000") -> false
function esCodigoPostal(valor) {
    return /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(_texto(valor));
}

// Dirección web http:// o https:// con dominio (o localhost, o una IP).
//   esURL("https://www.ejemplo.com/pagina") -> true      esURL("www.ejemplo.com") -> false
//   esURL("ftp://ejemplo.com") -> false                   esURL("http://") -> false
function esURL(valor) {
    let t = _texto(valor);
    if (t === "") return false;
    try {
        let url = new URL(t);
        if (url.protocol !== "http:" && url.protocol !== "https:") return false;
        let host = url.hostname;
        return host === "localhost" ||
            /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(host) ||
            /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host);
    } catch (error) {
        return false;
    }
}


// ---------------------------------------------------------------------
// 4. FECHAS Y HORAS
// ---------------------------------------------------------------------

// Fecha dd/mm/aaaa que EXISTA (comprueba meses, días y años bisiestos).
// Admite 1 o 2 cifras en día y mes, y el año con 4 cifras (desde 1000).
//   esFechaValida("29/02/2024") -> true      esFechaValida("29/02/2023") -> false
//   esFechaValida("31/04/2024") -> false     esFechaValida("2024-02-10") -> false
function esFechaValida(valor) {
    return _partesFecha(valor) !== null;
}

// Fecha de nacimiento (dd/mm/aaaa) de una persona con al menos edadMinima
// años cumplidos (por defecto 18). Una fecha futura da false.
// El tercer parámetro (hoy) es opcional y sirve para probar con otra fecha.
//   esMayorDeEdad("15/06/2000") -> true (si hoy ya tiene 18 o más)
//   esMayorDeEdad("15/06/2010", 14) -> true si ya ha cumplido 14
function esMayorDeEdad(valor, edadMinima = 18, hoy = new Date()) {
    let partes = _partesFecha(valor);
    if (partes === null) return false;
    let edad = hoy.getFullYear() - partes[2];
    let mesHoy = hoy.getMonth() + 1;
    if (mesHoy < partes[1] || (mesHoy === partes[1] && hoy.getDate() < partes[0])) {
        edad--;
    }
    return edad >= edadMinima;
}

// Hora hh:mm (o hh:mm:ss) de 00:00 a 23:59.
//   esHoraValida("23:59") -> true      esHoraValida("9:05") -> true      esHoraValida("24:00") -> false
function esHoraValida(valor) {
    return /^([01]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(_texto(valor));
}


// ---------------------------------------------------------------------
// 5. CONTRASEÑAS Y CAMPOS QUE DEBEN COINCIDIR
// ---------------------------------------------------------------------

// Contraseña "segura": 8 caracteres o más, con minúscula, mayúscula y número.
// (Si piden también un símbolo, añade:  && /[^A-Za-z0-9]/.test(texto)  )
//   esContrasenaSegura("Hola1234") -> true      esContrasenaSegura("hola1234") -> false
//   esContrasenaSegura("Hola12") -> false
function esContrasenaSegura(texto) {
    return typeof texto === "string" &&
        texto.length >= 8 &&
        /[a-z]/.test(texto) &&
        /[A-Z]/.test(texto) &&
        /\d/.test(texto);
}

// ¿Los dos valores son exactamente iguales? (para repetir contraseña o correo)
// Distingue mayúsculas y no quita espacios. null / undefined dan false.
//   coinciden("abc123", "abc123") -> true      coinciden("abc123", "ABC123") -> false
function coinciden(valor1, valor2) {
    return valor1 !== null && valor1 !== undefined && valor1 === valor2;
}


// ---------------------------------------------------------------------
// 6. CASILLAS, DESPLEGABLES Y RADIOS
//    Reciben el id del elemento (o el propio elemento).
// ---------------------------------------------------------------------

// ¿Está marcada la casilla (checkbox)? Útil para "acepto las condiciones".
//   <input type="checkbox" id="condiciones">
//   estaMarcada("condiciones") -> true / false
function estaMarcada(elementoOId) {
    let elemento = _elemento(elementoOId);
    return elemento !== null && elemento.checked === true;
}

// ¿Se ha elegido en el <select> una opción con valor (no la de "Elige...")?
// La opción de relleno debe tener value="".
//   <select id="pais"><option value="">Elige...</option><option value="es">España</option></select>
//   opcionElegida("pais") -> true / false
function opcionElegida(elementoOId) {
    let elemento = _elemento(elementoOId);
    return elemento !== null &&
        typeof elemento.value === "string" &&
        elemento.value.trim() !== "";
}

// ¿Hay algún radio marcado dentro del grupo con ese name?
//   <input type="radio" name="sexo" value="m"> <input type="radio" name="sexo" value="f">
//   radioElegido("sexo") -> true / false
function radioElegido(nombreDelGrupo) {
    let radios = document.getElementsByName(nombreDelGrupo);
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].type === "radio" && radios[i].checked) return true;
    }
    return false;
}
