function tema() {
  const check = document.getElementById("tema");

  if (check.checked) {
    localStorage.setItem("tema", "escuro");
    document.body.classList.add("dark");
  } else {
    localStorage.setItem("tema", "claro");
    document.body.classList.remove("dark");
  }
}

window.onload = () => {
  const valor = localStorage.getItem("tema");
  const check = document.getElementById("tema");

  if (valor === "escuro") {
    document.body.classList.add("dark");
    check.checked = true;
  } else {
    document.body.classList.remove("dark");
    check.checked = false;
  }
};

function abre() {
  const modal = document.querySelector(".modal");
  modal.classList.add("ativo");
}

function fecha() {
  const modal = document.querySelector(".modal");
  modal.classList.remove("ativo");
}
