const students = ["Nan Chai", "Aung Myat", "Priya Rao", "Maya Lin"];

const list = document.querySelector("#list");

list.innerHTML = students.map((name) => `<li>${name}</li>`).join("");
document.title = `Student Directory (${students.length})`;