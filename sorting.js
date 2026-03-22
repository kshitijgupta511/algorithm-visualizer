let array = [];
let size = 60;

function generateArray() {
  const container = document.getElementById("visualizer");
  container.className = "";
  container.innerHTML = "";

  array = [];

  for (let i = 0; i < size; i++) {
    let val = Math.floor(Math.random() * 300);
    array.push(val);

    let bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = val + "px";
    container.appendChild(bar);
  }
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function startSorting(algo, speed) {
  let bars = document.getElementsByClassName("bar");

  if (algo === "Bubble") {
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size - i - 1; j++) {
        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          bars[j].style.height = array[j] + "px";
          bars[j + 1].style.height = array[j + 1] + "px";
          await sleep(speed);
        }
      }
    }
  }

  if (algo === "Selection") {
    for (let i = 0; i < size; i++) {
      let min = i;
      for (let j = i + 1; j < size; j++) {
        if (array[j] < array[min]) min = j;
      }
      [array[i], array[min]] = [array[min], array[i]];
      bars[i].style.height = array[i] + "px";
      bars[min].style.height = array[min] + "px";
      await sleep(speed);
    }
  }
}
