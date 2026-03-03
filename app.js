function toBool(value) {
  return value === "true";
}

document.getElementById("btnCalcular").addEventListener("click", () => {
  const A = toBool(document.getElementById("a").value);
  const B = toBool(document.getElementById("b").value);
  const op = document.getElementById("op").value;

  let resultado;

  if (op === "AND") {
    resultado = A && B;
  } else if (op === "OR") {
    resultado = A || B;
  } else if (op === "NOT_A") {
    resultado = !A;
  }

  document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
});