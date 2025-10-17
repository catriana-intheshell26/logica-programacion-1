function compararNumeros() {
  const val1 = document.getElementById("num1").value;
  const val2 = document.getElementById("num2").value;
  const val3 = document.getElementById("num3").value;

  if (val1.trim() === "" || val2.trim() === "" || val3.trim() === "") {
    document.getElementById("resultado").innerText = "Llena los campos.";
    return;
  }

  const a = Number(val1);
  const b = Number(val2);
  const c = Number(val3);

  if (a === b && b === c) {
    document.getElementById("resultado").innerText = `✨ Todos los números son iguales: ${a}, ${b}, ${c}`;
    return;
  }

  let mayor, medio, menor;

  if (a >= b && a >= c) {
    mayor = a;
    medio = b >= c ? b : c;
    menor = b < c ? b : c;
  } else if (b >= a && b >= c) {
    mayor = b;
    medio = a >= c ? a : c;
    menor = a < c ? a : c;
  } else {
    mayor = c;
    medio = a >= b ? a : b;
    menor = a < b ? a : b;
  }

  document.getElementById("resultado").innerHTML = `
     Mayor a menor: ${mayor}, ${medio}, ${menor} || Menor a mayor: ${menor}, ${medio}, ${mayor} ||`;
}
