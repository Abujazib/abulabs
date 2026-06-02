const sildebar = document.querySelector(".card");
function openBar() {
  sildebar.style.left = "0";
}
function closeBar() {
  sildebar.style.left = "-60%";
}
const tbody = document.getElementById("table-body");

tests.forEach((test) => {
  const row = document.createElement("tr");

  // Decide whether to use input or textarea

  row.innerHTML = `
    <td>${test.name}</td>
    <td>${test.unit}</td>
    <td>${test.normalRange}</td>
  `;

  tbody.appendChild(row);
});
const heading = document.getElementById("testHeading");
const checkboxes = document.querySelectorAll("input[type=checkbox]");

function updateHeading() {
  const selected = [];
  checkboxes.forEach((cb) => {
    if (cb.checked) {
      selected.push(cb.value);
    }
  });

  if (selected.length === 0) {
    heading.textContent = "No test selected";
  } else {
    heading.textContent = selected.join(" & ");
  }
}

checkboxes.forEach((cb) => {
  cb.addEventListener("change", updateHeading);
});
const tableBody = document.querySelector("#table-body");
const cbcCheckbox = document.querySelector("#cbcCheckbox");
const esrCheckbox = document.querySelector("#esrCheckbox");
const rwdCheckbox = document.querySelector("#rwdCheckbox");
const sugfCheckbox = document.querySelector("#sugfCheckbox");
const sugppCheckbox = document.querySelector("#sugppCheckbox");
const sugrCheckbox = document.querySelector("#sugrCheckbox");
const lftCheckbox = document.querySelector("#lftcheckbox");

function renderRows() {
  const refran = document.getElementById("refran");
  const refrva = document.getElementById("refval");
  tableBody.innerHTML = ""; // clear table body

  // Collect selected categories
  const selectedCategories = [];
  if (cbcCheckbox.checked) selectedCategories.push("cbc");
  if (esrCheckbox.checked) selectedCategories.push("esr");
  if (rwdCheckbox.checked) selectedCategories.push("rdw");
  if (sugfCheckbox.checked) selectedCategories.push("sugf");
  if (sugppCheckbox.checked) selectedCategories.push("sugpp");
  if (sugrCheckbox.checked) selectedCategories.push("sugr");
  if (lftCheckbox.checked) selectedCategories.push("lft");

  // Add rows for selected categories
  tests
    .filter((test) => selectedCategories.includes(test.category))
    .forEach((test) => {
      const row = document.createElement("tr");
      // Decide whether to use input or textarea

      row.innerHTML = `
      <td>${test.name}</td>
        <td><input type="text" placeholder="${test.placeholder}" /></td>
        <td><input value="${test.normalRange}" style="width: 100%;"/></td>
      `;
      tableBody.appendChild(row);
    });
}

// Initial state
renderRows();

// Toggle rows when checkboxes change
cbcCheckbox.addEventListener("change", renderRows);
esrCheckbox.addEventListener("change", renderRows);
rwdCheckbox.addEventListener("change", renderRows);
sugfCheckbox.addEventListener("change", renderRows);
sugppCheckbox.addEventListener("change", renderRows);
sugrCheckbox.addEventListener("change", renderRows);
lftCheckbox.addEventListener("change", renderRows);

// Keep track of the selected input
let selectedInput = null;

document.addEventListener("focusin", function (e) {
  if (e.target.matches("input")) {
    selectedInput = e.target;
  }
});

document.getElementById("boldBtn").addEventListener("click", function () {
  if (selectedInput) {
    selectedInput.style.fontWeight = "700";
  }
});
