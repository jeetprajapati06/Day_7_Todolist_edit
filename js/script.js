 let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";
let editIndex = -1;

const form = document.querySelector(".todo-form");
const input = document.getElementById("todo-input");
const list = document.querySelector(".todo-list");
const badge = document.querySelector(".badge");
const itemsLeft = document.querySelector(".todo-footer span");
const filters = document.querySelectorAll(".filter");

// ADD / UPDATE TASK
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    if (editIndex === -1) {
        tasks.push({
            text,
            completed: false
        });
    } else {
        tasks[editIndex].text = text;
        editIndex = -1;
    }

    input.value = "";
    save();
    render();
});

// CLICK EVENTS
list.addEventListener("click", function (e) {
    const item = e.target.closest(".todo-item");
    const index = item.dataset.index;

    if (e.target.classList.contains("todo-action")) {
        // DELETE
        tasks.splice(index, 1);
    }

    else if (e.target.classList.contains("edit-btn")) {
        // EDIT (input me open, niche bhi rahega)
        input.value = tasks[index].text;
        input.focus();
        editIndex = index;
    }

    else if (e.target.classList.contains("todo-text")) {
        // TOGGLE COMPLETE
        tasks[index].completed = !tasks[index].completed;
    }

    save();
    render();
});

// FILTERS
filters.forEach(btn => {
    btn.addEventListener("click", () => {
        filter = btn.textContent.toLowerCase();

        filters.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        render();
    });
});

// SAVE LOCAL
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// RENDER
function render() {
    list.innerHTML = "";

    let filtered = tasks.filter(t => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
    });

    filtered.forEach((t, i) => {
        const item = document.createElement("article");
        item.className = "todo-item " + (t.completed ? "completed" : "");
        item.dataset.index = i;

        item.innerHTML = `
            <span class="todo-text">${t.text}</span>
            <div>
                <button class="edit-btn">Edit</button>
                <button class="todo-action">Delete</button>
            </div>
        `;

        list.appendChild(item);
    });

    const total = tasks.length;
    const active = tasks.filter(t => !t.completed).length;

    badge.textContent = total + " tasks";
    itemsLeft.textContent = active + " items left";
}

render();