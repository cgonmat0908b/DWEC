// =====================================================================
//  Mates.js  -  Fórmulas matemáticas para el examen (Tema 3)
//
//  Uso:   <script src="Mates.js"></script>
//         (ponlo ANTES de tu propio <script>)
//
//  - Todas las funciones reciben NÚMEROS, no texto. Convierte antes lo que
//    venga de un input o de un prompt:  Number(texto)  o  parseFloat(texto).
//  - Si los datos no valen (texto, radio negativo, log de un negativo...)
//    devuelven NaN. Compruébalo con isNaN(resultado).
//  - Devuelven el número SIN redondear. Para mostrarlo usa
//    resultado.toFixed(2)  o  redondear(resultado, 2).
//  - Los ángulos de las funciones de trigonometría van en GRADOS.
//  - CUIDADO con los nombres: si en tu script declaras con let/const algo
//    que se llame igual que una de estas funciones, el navegador da el
//    error "has already been declared". Usa otro nombre.
//
//  Índice:  1. Redondeo y aleatorios     6. Trigonometría (en grados)
//           2. Geometría                  7. Logaritmos
//           3. Ecuaciones                 8. pH
//           4. Estadística                9. Otros (factorial, primos, %)
//           5. Conversiones
// =====================================================================


// Funciones privadas de apoyo (empiezan por _ para no chocar con las tuyas).
function _sonNumeros(...valores) {
    return valores.every(function (v) {
        return typeof v === "number" && isFinite(v);
    });
}
function _sonDimensiones(...valores) {
    return valores.every(function (v) {
        return typeof v === "number" && isFinite(v) && v >= 0;
    });
}


// ---------------------------------------------------------------------
// 1. REDONDEO Y ALEATORIOS
// ---------------------------------------------------------------------

// Redondea a n decimales (los .5 suben, también en negativos).
// toFixed puede fallar en los empates: (1.005).toFixed(2) da "1.00".
//   redondear(1.005, 2) -> 1.01       redondear(2.5) -> 3      redondear(-2.5) -> -3
//   redondear(1234, -2) -> 1200
function redondear(numero, decimales = 0) {
    if (!_sonNumeros(numero, decimales)) return NaN;
    let signo = numero < 0 ? -1 : 1;
    let valor = Math.abs(numero);
    let resultado;
    if (decimales >= 0 && Number.isInteger(valor)) {
        resultado = valor;   // un entero no cambia al quitarle decimales
    } else if (String(valor).includes("e")) {
        // Números muy grandes o muy pequeños (notación científica)
        let factor = Math.pow(10, Math.abs(decimales));
        resultado = decimales >= 0 ? Math.round(valor * factor) / factor : Math.round(valor / factor) * factor;
    } else {
        resultado = Number(Math.round(Number(valor + "e" + decimales)) + "e" + (-decimales));
    }
    return signo * resultado + 0;   // el + 0 evita el -0
}

// Entero al azar entre A y B, AMBOS incluidos.
//   aleatorioEntre(1, 6)  -> 1, 2, 3, 4, 5 o 6
// Con Math.round(Math.random() * (B - A)) + A los extremos salen la mitad
// de veces que el resto; Math.floor(... * (B - A + 1)) los reparte igual.
function aleatorioEntre(A, B) {
    if (!_sonNumeros(A, B)) return NaN;
    let minimo = Math.ceil(Math.min(A, B));
    let maximo = Math.floor(Math.max(A, B));
    if (minimo > maximo) return NaN;   // no hay ningún entero entre A y B
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

// Decimal al azar entre A (incluido) y B (sin incluir).
//   aleatorioDecimal(0, 1) -> 0.4372...
function aleatorioDecimal(A, B) {
    if (!_sonNumeros(A, B)) return NaN;
    return Math.random() * (B - A) + A;
}


// ---------------------------------------------------------------------
// 2. GEOMETRÍA
// ---------------------------------------------------------------------

// Círculo
//   longitudCircunferencia(2) -> 12.566...      areaCirculo(2) -> 12.566...
function longitudCircunferencia(radio) {
    if (!_sonDimensiones(radio)) return NaN;
    return 2 * Math.PI * radio;
}
function areaCirculo(radio) {
    if (!_sonDimensiones(radio)) return NaN;
    return Math.PI * Math.pow(radio, 2);
}

// Triángulo
//   areaTriangulo(4, 3) -> 6                 (base * altura / 2)
//   areaTrianguloLados(3, 4, 5) -> 6         (fórmula de Herón; NaN si no se puede formar)
function areaTriangulo(base, altura) {
    if (!_sonDimensiones(base, altura)) return NaN;
    return base * altura / 2;
}
function areaTrianguloLados(a, b, c) {
    if (!_sonDimensiones(a, b, c)) return NaN;
    if (a + b <= c || a + c <= b || b + c <= a) return NaN;
    let s = (a + b + c) / 2;
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

// Triángulo rectángulo
//   hipotenusa(3, 4) -> 5                    (a partir de los dos catetos)
//   cateto(5, 3) -> 4                        (a partir de la hipotenusa y el otro cateto)
function hipotenusa(cateto1, cateto2) {
    if (!_sonDimensiones(cateto1, cateto2)) return NaN;
    return Math.sqrt(Math.pow(cateto1, 2) + Math.pow(cateto2, 2));
}
function cateto(hipotenusa, otroCateto) {
    if (!_sonDimensiones(hipotenusa, otroCateto)) return NaN;
    if (hipotenusa < otroCateto) return NaN;
    return Math.sqrt(Math.pow(hipotenusa, 2) - Math.pow(otroCateto, 2));
}

// Distancia entre dos puntos (x1, y1) y (x2, y2).
//   distanciaPuntos(0, 0, 3, 4) -> 5
function distanciaPuntos(x1, y1, x2, y2) {
    if (!_sonNumeros(x1, y1, x2, y2)) return NaN;
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

// Cilindro (el área es la TOTAL: lateral + las dos bases)
//   volumenCilindro(1, 2) -> 6.283...        areaCilindro(1, 2) -> 18.849...
function volumenCilindro(radio, altura) {
    if (!_sonDimensiones(radio, altura)) return NaN;
    return Math.PI * Math.pow(radio, 2) * altura;
}
function areaCilindro(radio, altura) {
    if (!_sonDimensiones(radio, altura)) return NaN;
    return 2 * Math.PI * radio * (radio + altura);
}

// Cono (el área es la TOTAL: lateral + la base)
//   generatrizCono(3, 4) -> 5                (lado inclinado)
//   volumenCono(3, 4) -> 37.699...           areaCono(3, 4) -> 75.398...
function generatrizCono(radio, altura) {
    if (!_sonDimensiones(radio, altura)) return NaN;
    return Math.sqrt(Math.pow(radio, 2) + Math.pow(altura, 2));
}
function volumenCono(radio, altura) {
    if (!_sonDimensiones(radio, altura)) return NaN;
    return Math.PI * Math.pow(radio, 2) * altura / 3;
}
function areaCono(radio, altura) {
    if (!_sonDimensiones(radio, altura)) return NaN;
    return Math.PI * radio * (radio + generatrizCono(radio, altura));
}

// Esfera
//   volumenEsfera(1) -> 4.188...             areaEsfera(1) -> 12.566...
function volumenEsfera(radio) {
    if (!_sonDimensiones(radio)) return NaN;
    return 4 / 3 * Math.PI * Math.pow(radio, 3);
}
function areaEsfera(radio) {
    if (!_sonDimensiones(radio)) return NaN;
    return 4 * Math.PI * Math.pow(radio, 2);
}


// ---------------------------------------------------------------------
// 3. ECUACIONES
// ---------------------------------------------------------------------

// Ecuación a·x² + b·x + c = 0. Devuelve un objeto:
//   { tipo, discriminante, soluciones }
// tipo puede ser:
//   "dos soluciones"      soluciones = [(-b+√d)/2a, (-b-√d)/2a]
//   "una solución doble"  soluciones = [x]
//   "sin solución real"   soluciones = []           (discriminante negativo)
//   "lineal"              soluciones = [x]          (a = 0: queda b·x + c = 0)
//   "infinitas soluciones" / "imposible"            (a = 0 y b = 0)
// Una diferencia menor de 1e-12 con 0 se toma como 0 (errores de decimales).
//   ecuacionSegundoGrado(1, -3, 2)  -> { tipo: "dos soluciones", discriminante: 1, soluciones: [2, 1] }
//   ecuacionSegundoGrado(1, 0, 1)   -> { tipo: "sin solución real", ... }
function ecuacionSegundoGrado(a, b, c) {
    if (!_sonNumeros(a, b, c)) return { tipo: "datos no válidos", discriminante: NaN, soluciones: [] };
    if (a === 0) {
        if (b === 0) {
            return { tipo: c === 0 ? "infinitas soluciones" : "imposible", discriminante: NaN, soluciones: [] };
        }
        return { tipo: "lineal", discriminante: NaN, soluciones: [-c / b] };
    }
    let discriminante = b * b - 4 * a * c;
    if (Math.abs(discriminante) < 1e-12) {
        return { tipo: "una solución doble", discriminante: 0, soluciones: [-b / (2 * a)] };
    }
    if (discriminante < 0) {
        return { tipo: "sin solución real", discriminante: discriminante, soluciones: [] };
    }
    let raiz = Math.sqrt(discriminante);
    return {
        tipo: "dos soluciones",
        discriminante: discriminante,
        soluciones: [(-b + raiz) / (2 * a), (-b - raiz) / (2 * a)]
    };
}

// Sistema de dos ecuaciones con dos incógnitas (regla de Cramer):
//   a1·x + b1·y = c1
//   a2·x + b2·y = c2
// Devuelve { tipo, x, y }. tipo: "solución única", "infinitas soluciones"
// o "sin solución" (en los dos últimos x e y valen null).
//   sistema2x2(1, 1, 3,  1, -1, 1) -> { tipo: "solución única", x: 2, y: 1 }
function sistema2x2(a1, b1, c1, a2, b2, c2) {
    if (!_sonNumeros(a1, b1, c1, a2, b2, c2)) return { tipo: "datos no válidos", x: null, y: null };
    let det = a1 * b2 - a2 * b1;
    if (det !== 0) {
        return {
            tipo: "solución única",
            x: (c1 * b2 - c2 * b1) / det,
            y: (a1 * c2 - a2 * c1) / det
        };
    }
    // det = 0: o no hay solución o hay infinitas.
    if (a1 === 0 && b1 === 0 && a2 === 0 && b2 === 0) {
        return { tipo: c1 === 0 && c2 === 0 ? "infinitas soluciones" : "sin solución", x: null, y: null };
    }
    // Hay solución solo si los términos independientes también son proporcionales.
    let compatible = (c1 * b2 - c2 * b1 === 0) && (a1 * c2 - a2 * c1 === 0);
    return { tipo: compatible ? "infinitas soluciones" : "sin solución", x: null, y: null };
}


// ---------------------------------------------------------------------
// 4. ESTADÍSTICA
// ---------------------------------------------------------------------

// Resumen de una serie de números en un objeto:
//   { cantidad, suma, media, maximo, minimo, rango }
// (con el array vacío: cantidad 0, suma 0 y el resto NaN)
//   estadisticas([4, 8, 6]) -> { cantidad: 3, suma: 18, media: 6, maximo: 8, minimo: 4, rango: 4 }
function estadisticas(numeros) {
    let lista = numeros.map(Number);
    let suma = lista.reduce(function (acumulado, n) { return acumulado + n; }, 0);
    if (lista.length === 0) {
        return { cantidad: 0, suma: 0, media: NaN, maximo: NaN, minimo: NaN, rango: NaN };
    }
    let maximo = Math.max(...lista);
    let minimo = Math.min(...lista);
    return {
        cantidad: lista.length,
        suma: suma,
        media: suma / lista.length,
        maximo: maximo,
        minimo: minimo,
        rango: maximo - minimo
    };
}

// Mediana: el valor central de la serie ordenada (con cantidad par, la media
// de los dos centrales). Array vacío -> NaN.
//   mediana([7, 1, 3]) -> 3        mediana([1, 2, 3, 4]) -> 2.5
function mediana(numeros) {
    if (numeros.length === 0) return NaN;
    let ordenados = numeros.map(Number).sort(function (a, b) { return a - b; });
    let mitad = Math.floor(ordenados.length / 2);
    if (ordenados.length % 2 === 1) return ordenados[mitad];
    return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
}


// ---------------------------------------------------------------------
// 5. CONVERSIONES
// ---------------------------------------------------------------------

// Grados <-> radianes (Math.sin, Math.cos... trabajan en radianes).
//   gradosARadianes(180) -> 3.14159...        radianesAGrados(Math.PI) -> 180
function gradosARadianes(grados) {
    if (!_sonNumeros(grados)) return NaN;
    return grados / 180 * Math.PI;
}
function radianesAGrados(radianes) {
    if (!_sonNumeros(radianes)) return NaN;
    return radianes * 180 / Math.PI;
}

// Deja un ángulo entre 0 (incluido) y 360 (sin incluir).
//   normalizarAngulo(370) -> 10        normalizarAngulo(-90) -> 270
function normalizarAngulo(grados) {
    if (!_sonNumeros(grados)) return NaN;
    return ((grados % 360) + 360) % 360;
}

// Temperatura
//   celsiusAFahrenheit(100) -> 212      fahrenheitACelsius(32) -> 0
//   celsiusAKelvin(0) -> 273.15         kelvinACelsius(273.15) -> 0
function celsiusAFahrenheit(c) {
    return _sonNumeros(c) ? c * 9 / 5 + 32 : NaN;
}
function fahrenheitACelsius(f) {
    return _sonNumeros(f) ? (f - 32) * 5 / 9 : NaN;
}
function celsiusAKelvin(c) {
    return _sonNumeros(c) ? c + 273.15 : NaN;
}
function kelvinACelsius(k) {
    return _sonNumeros(k) ? k - 273.15 : NaN;
}


// ---------------------------------------------------------------------
// 6. TRIGONOMETRÍA EN GRADOS
//    Math.sin(Math.PI) da 1.2246e-16 en vez de 0. Estas funciones redondean
//    a 10 decimales para que salgan los valores "limpios".
//    Las inversas (arco...) devuelven el ángulo en GRADOS.
// ---------------------------------------------------------------------

function _limpiar(numero) {
    return redondear(numero, 10);
}

//   seno(30) -> 0.5      coseno(60) -> 0.5      tangente(45) -> 1
//   tangente(90) -> NaN  (no está definida: 90, 270...)
function seno(grados) {
    if (!_sonNumeros(grados)) return NaN;
    return _limpiar(Math.sin(gradosARadianes(grados)));
}
function coseno(grados) {
    if (!_sonNumeros(grados)) return NaN;
    return _limpiar(Math.cos(gradosARadianes(grados)));
}
function tangente(grados) {
    if (!_sonNumeros(grados)) return NaN;
    if (coseno(grados) === 0) return NaN;
    return _limpiar(Math.tan(gradosARadianes(grados)));
}

//   arcoSeno(0.5) -> 30      arcoCoseno(0.5) -> 60      arcoTangente(1) -> 45
//   arcoSeno y arcoCoseno solo existen entre -1 y 1 (si no, NaN).
function arcoSeno(valor) {
    if (!_sonNumeros(valor)) return NaN;
    return _limpiar(radianesAGrados(Math.asin(valor)));
}
function arcoCoseno(valor) {
    if (!_sonNumeros(valor)) return NaN;
    return _limpiar(radianesAGrados(Math.acos(valor)));
}
function arcoTangente(valor) {
    if (!_sonNumeros(valor)) return NaN;
    return _limpiar(radianesAGrados(Math.atan(valor)));
}

// Ángulo del punto (x, y) respecto al eje X, entre -180 y 180 grados
// (ten en cuenta el cuadrante, a diferencia de arcoTangente(y / x)).
//   arcoTangente2(1, -1) -> 135        (y = 1, x = -1)
function arcoTangente2(y, x) {
    if (!_sonNumeros(y, x)) return NaN;
    return _limpiar(radianesAGrados(Math.atan2(y, x)));
}


// ---------------------------------------------------------------------
// 7. LOGARITMOS
//    JavaScript solo trae logaritmo natural (Math.log) y en base 10 y 2.
//    Para otra base: cambio de base, log_b(x) = ln(x) / ln(b).
//    Se devuelve NaN si x <= 0 o si la base es <= 0 o igual a 1.
// ---------------------------------------------------------------------

//   ln(Math.E) -> 1      log10(1000) -> 3      log2(8) -> 3
function ln(x) {
    if (!_sonNumeros(x) || x <= 0) return NaN;
    return Math.log(x);
}
function log10(x) {
    if (!_sonNumeros(x) || x <= 0) return NaN;
    return Math.log10(x);
}
function log2(x) {
    if (!_sonNumeros(x) || x <= 0) return NaN;
    return Math.log2(x);
}

// Logaritmo en cualquier base. Si el resultado está a menos de 1e-12 de un
// entero se devuelve ese entero (Math.log(125) / Math.log(5) da 3.0000000000000004).
//   logBase(81, 3) -> 4        logBase(125, 5) -> 3        logBase(10, 2) -> 3.3219...
function logBase(x, base) {
    if (!_sonNumeros(x, base) || x <= 0 || base <= 0 || base === 1) return NaN;
    let resultado = Math.log(x) / Math.log(base);
    let entero = Math.round(resultado);
    return Math.abs(resultado - entero) < 1e-12 ? entero : resultado;
}


// ---------------------------------------------------------------------
// 8. pH
//    pH = -log10([H+]) donde [H+] es la concentración de iones (mol/L).
// ---------------------------------------------------------------------

//   calcularPH(0.001) -> 3         (NaN si la concentración no es mayor que 0)
function calcularPH(iones) {
    if (!_sonNumeros(iones) || iones <= 0) return NaN;
    return _limpiar(-Math.log10(iones)) + 0;
}

//   clasificarPH(3) -> "ácido"      clasificarPH(7) -> "neutro"      clasificarPH(11) -> "básico"
//   (devuelve "" si el pH no es un número)
function clasificarPH(ph) {
    if (!_sonNumeros(ph)) return "";
    if (Math.abs(ph - 7) < 1e-9) return "neutro";
    return ph < 7 ? "ácido" : "básico";
}

// Operación inversa: de pH a concentración de iones.
//   concentracionDesdePH(3) -> 0.001
function concentracionDesdePH(ph) {
    if (!_sonNumeros(ph)) return NaN;
    return Math.pow(10, -ph);
}


// ---------------------------------------------------------------------
// 9. OTROS
// ---------------------------------------------------------------------

// Factorial de un entero entre 0 y 170 (de 171 en adelante da Infinity).
//   factorial(5) -> 120      factorial(0) -> 1      factorial(-1) -> NaN
function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// ¿Es primo? (solo enteros mayores que 1)
//   esPrimo(7) -> true      esPrimo(1) -> false      esPrimo(9) -> false
function esPrimo(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Máximo común divisor y mínimo común múltiplo de dos enteros.
//   mcd(12, 18) -> 6      mcm(4, 6) -> 12      (con un 0, mcm da 0)
function mcd(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) return NaN;
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
        let resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}
function mcm(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) return NaN;
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / mcd(a, b);
}

// Porcentajes
//   porcentajeDe(21, 200) -> 42              (el 21 % de 200)
//   variacionPorcentual(50, 60) -> 20        (de 50 a 60 sube un 20 %; NaN si antes es 0)
function porcentajeDe(porcentaje, cantidad) {
    if (!_sonNumeros(porcentaje, cantidad)) return NaN;
    return cantidad * porcentaje / 100;
}
function variacionPorcentual(antes, despues) {
    if (!_sonNumeros(antes, despues) || antes === 0) return NaN;
    return (despues - antes) / antes * 100;
}
