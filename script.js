const form = document.getElementById("main-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  console.log("form inviato", e);
  const formInput = document.getElementById("item");
  const valueInput = formInput.value;
  console.log(valueInput);
  const list = document.createElement("div");
  list.classList.add("stileLista");
  list.innerHTML = `<ul><li>${valueInput}<button>elimina</button></li></ul>`;
  const actualList = document.getElementById("savedItem");
  actualList.appendChild(list);
  form.reset();
});
