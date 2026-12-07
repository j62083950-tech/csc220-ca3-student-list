// ---- Part 2: practise promises ----

const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const step = (ms, value) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (value === "broken") {
        reject(new Error("This step is broken"));
      } else {
        resolve(value);
      }
    }, ms);
  });

// Step 4 (example flat chain) — kept for reference, not run automatically
// delay(500, "red")
//   .then((colour) => { console.log(colour); return delay(2000, "green"); })
//   .then((colour) => { console.log(colour); return delay(1000, "yellow"); })
//   .then((colour) => { console.log(colour); });

// Step 5 (example chain with a broken step) — kept for reference
// step(500, "red")
//   .then((colour) => { console.log(colour); return step(2000, "broken"); })
//   .then((colour) => { console.log(colour); return step(1000, "yellow"); })
//   .then((colour) => { console.log(colour); })
//   .catch((err) => console.log("Stopped:", err.message));

// ---- Part 3: the same code with async and await ----

const runLights = async () => {
  try {
    console.log(await step(500, "red"));
    console.log(await step(2000, "green"));
    console.log(await step(1000, "yellow"));
  } catch (err) {
    console.log("Stopped:", err.message);
  } finally {
    console.log("Traffic light finished.");
  }
};

// Commented out so it does not run on every refresh.
// Run it by hand in the Console: runLights()
// runLights();

// ---- Part 4: get real data ----

const url = "https://jsonplaceholder.typicode.com/users";
const loadButton = document.querySelector("#load");
const statusEl = document.querySelector("#status");
const userList = document.querySelector("#users");

// ---- Part 5: show the users on the page ----

const showUsers = async () => {
  statusEl.classList.remove("error");
  statusEl.textContent = "Loading...";
  userList.innerHTML = "";

  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const users = await res.json();

    userList.innerHTML = users
      .map(({ name, email }) => `<li>${name} — <span>${email}</span></li>`)
      .join("");

    statusEl.textContent = `${users.length} users loaded.`;
  } catch (err) {
    statusEl.classList.add("error");
    statusEl.textContent = "Sorry, the users could not be loaded.";
    console.error(err.message);
  }
};

loadButton.addEventListener("click", showUsers);
delay(1000, "hello").then((value) => console.log(value));