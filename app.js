let nota1 = parseFloat(prompt("Ingrese la primera nota:"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota:"));

let promedio = (nota1 + nota2 + nota3) / 3;

let mensaje = "";

if (promedio >= 6.0) {
    mensaje = "¡Excelente! Tienes promedio " + promedio;
} else if (promedio >= 5.0 && promedio < 6.0) {
    mensaje = "Tienes promedio " + promedio + ". Sigue adelante, puedes mejorar!";
} else if (promedio >= 4.0 && promedio < 5.0) {
    mensaje = "Tienes promedio " + promedio + ". Debes esforzarte más.";
} else {
    mensaje = "Has reprobado con promedio " + promedio + ". Continúa intentándolo.";
}


document.write(mensaje);


window.alert(mensaje);


console.log(mensaje);

