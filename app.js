let mode = "sorting";
let speed = 50;

const algorithmSelect = document.getElementById("algorithm");

const sortingAlgos = ["Bubble", "Selection"];
const pathAlgos = ["BFS", "DFS"];

document.getElementById("mode").onchange = function () {
  mode = this.value;
  updateAlgorithms();
  reset();
};

document.getElementById("speed").oninput = function () {
  speed = 101 - this.value;
};

function updateAlgorithms() {
  algorithmSelect.innerHTML = "";
  let list = mode === "sorting" ? sortingAlgos : pathAlgos;

  list.forEach(a => {
    let opt = document.createElement("option");
    opt.text = a;
    algorithmSelect.add(opt);
  });
}

function start() {
  let algo = algorithmSelect.value;

  if (mode === "sorting") startSorting(algo, speed);
  else startPathfinding(algo, speed);
}

function reset() {
  if (mode === "sorting") generateArray();
  else generateGrid();
}

updateAlgorithms();
reset();
