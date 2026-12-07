// Step 4: Change var to const/let
const students = [
    { name: "Anna", score: 82 },
    { name: "Boon", score: 95 },
    { name: "Chai", score: 58 },
    { name: "Shine", score: 80 },
];

// Step 11: Reuse the pass rule
const PASS_MARK = 60;

const isPassed = ({ score }) => score >= PASS_MARK;

// Step 6, 7, & 8: filter, map, destructuring, and template literals
const getPassed = (list) =>
    list
        .filter(isPassed)
        .map(({ name, score }) => `Passed: ${name} (${score})`);

// Step 9: Find the elements on the page
const form = document.querySelector("#student-form");
const nameInput = document.querySelector("#name");
const scoreInput = document.querySelector("#score");
const list = document.querySelector("#list");
const summary = document.querySelector("#summary");

// Step 12 & 13: render function with passed highlighting and remove button
const render = () => {
    list.innerHTML = "";
    
    students.forEach((student, index) => {
        const { name, score } = student;
        const li = document.createElement("li");
        li.textContent = `${name} (${score})`;
        li.dataset.index = index;

        if (isPassed(student)) {
            li.classList.add("passed");
        }

        // Step 13: Add a × button to every student
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "×";
        removeBtn.classList.add("remove");
        li.append(removeBtn);

        list.append(li);
    });

    const passedCount = getPassed(students).length;
    summary.textContent = `Passed: ${passedCount} of ${students.length}`;
};

// Step 10: Add new students to the list
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop page reload
    
    const nameText = nameInput.value.trim();
    const scoreText = scoreInput.value;

    // Check for empty input
    if (nameText === "" || scoreText === "") return;

    const scoreValue = Number(scoreText);
    
    // Create new student object and push to array
    students.push({ name: nameText, score: scoreValue });
    
    // Re-render the list
    render();
    
    // Clear the form inputs
    form.reset();
    nameInput.focus();
});

// Step 14: One click listener on the list (Event Delegation)
list.addEventListener("click", (e) => {
    const button = e.target.closest(".remove");
    
    if (!button) return; // The click was not on a × button

    const index = Number(button.closest("li").dataset.index);
    students.splice(index, 1); // Remove 1 item at that position
    render();
});

// Initial render to show the starting students
render();