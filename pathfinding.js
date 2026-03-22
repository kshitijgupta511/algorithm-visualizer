let grid = [];
let rows = 25, cols = 25;

function generateGrid() {
  const container = document.getElementById("visualizer");
  container.className = "grid";
  container.innerHTML = "";

  grid = [];

  for (let i = 0; i < rows; i++) {
    let row = [];
    for (let j = 0; j < cols; j++) {
      let cell = document.createElement("div");
      cell.className = "cell";

      if (Math.random() < 0.2) {
        cell.classList.add("wall");
        row.push(1);
      } else {
        row.push(0);
      }

      container.appendChild(cell);
    }
    grid.push(row);
  }
}

function startPathfinding(algo, speed) {
  alert(algo + " visualization coming soon");
}
