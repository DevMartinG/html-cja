document.querySelectorAll("#tablaUsuarios th").forEach(th => {
  th.addEventListener("click", () => {
    const table = th.closest("table");
    const tbody = table.querySelector("tbody");
    const index = Array.from(th.parentNode.children).indexOf(th);
    const rows = Array.from(tbody.querySelectorAll("tr"));

    const sortedRows = rows.sort((a, b) => {
      let valA = a.children[index].innerText;
      let valB = b.children[index].innerText;

      // Si es número, ordenar como número
      if (!isNaN(valA) && !isNaN(valB)) {
        return Number(valA) - Number(valB);
      }
      return valA.localeCompare(valB);
    });

    tbody.innerHTML = "";
    sortedRows.forEach(row => tbody.appendChild(row));
  });
});