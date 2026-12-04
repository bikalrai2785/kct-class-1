const numbers = [1, 2, 3, 4, 5];

let count = 0;

for (let i = 0; i < numbers.length; i++) {
  // count += numbers[i];
  count = count + numbers[i];
}

console.log(count);

let count2 = 0;

// numbers.forEach(function (value) {
//   count2 += value;
// });

numbers.forEach((value, index) => {
  count2 += value;
  console.log(index);
});

console.log("count2", count2);

// todo code
const completion = document.querySelector(".completion");
console.log(completion);

const firstChildCompletion = completion.firstElementChild;

console.log(firstChildCompletion);

const lastChildCompletion = completion.lastElementChild;

const taskInputEl = document.querySelector(".input-todo input");

const addBtn = document.getElementById("addBtn");

console.log(taskInputEl, addBtn);

const middleChildCompletion = lastChildCompletion.previousElementSibling;

console.log(middleChildCompletion);

const todoList = document.getElementById("todo-list");

// todo array
let todoArray = [];

// todo id
let id = 1;

const renderCompletion = () => {
  lastChildCompletion.textContent = todoArray.length;
};

function renderList() {
  todoList.innerHTML = "";

  todoArray.forEach((todo) => {
    console.log(todo);
    todoList.innerHTML += `<div class="todo" data-id="${todo.id}">
          <input type="checkbox" />
          <div class="task">${todo.id}: ${todo.task}</div>

          <div class="btns">
            <button id="editBtn">Edit</button>
            <button id="deleteBtn">Delete</button>
          </div>
        </div>
        `;

    const allCheckBoxes = document.querySelectorAll("input[type='checkbox']");
    console.log(allCheckBoxes);

    allCheckBoxes.forEach((checkbox) => {
      checkbox.addEventListener("change", function () {
        const completed = document.querySelectorAll(
          "input[type='checkbox']:checked",
        ).length;

        firstChildCompletion.textContent = completed;
      });
    });
  });
}

addBtn.addEventListener("click", () => {
  const newTaskValue = taskInputEl.value;
  console.log("Task", newTaskValue);

  const newTodo = {
    id,
    task: newTaskValue,
  };

  todoArray.push(newTodo);
  id++;

  taskInputEl.value = "";

  renderCompletion();
  renderList();
});

const todos = document.querySelector("#todos");

todos.addEventListener("click", (e) => {
  const currentTarget = e.target;
  console.log(currentTarget);

  let currentTodo = currentTarget.closest(".todo");
  // console.log(currentTarget.parentElement);

  const todoId = Number(currentTodo.dataset.id);

  console.log("todoId", todoId);

  const currentTask = currentTodo.lastElementChild.previousElementSibling;

  if (currentTarget.getAttribute("id") === "editBtn") {
    // we move the && check into and nest it inside the first if check: where we first check if the target we clicked is edit button, then inside, we check again if the text is edit
    if (currentTarget.textContent === "Edit") {
      currentTarget.textContent = "Save";

      const inputElement = document.createElement("input");
      inputElement.value = currentTask.textContent;

      currentTask.replaceWith(inputElement);

      // we use only one else if here to check if the text is Save and then conduct the
    } else if (currentTarget.textContent === "Save") {
      console.log(currentTarget);
      const newDiv = document.createElement("div");

      const newCurrentTask = currentTarget.parentElement.previousElementSibling;

      newDiv.textContent = newCurrentTask.value;

      todoArray.forEach((todo) => {
        if (todo.id === todoId) {
          todo.task = newCurrentTask.value;
        }
      });

      newCurrentTask.replaceWith(newDiv);

      currentTarget.textContent = "Edit";

      renderList();
      renderCompletion();
    }
  }

  if (currentTarget.getAttribute("id") === "deleteBtn") {
    todoArray = todoArray.filter((todo) => {
      return todo.id !== todoId;
    });

    renderList();
    renderCompletion();
  }
});

console.log(todoArray);
renderCompletion();
renderList();

// uncomment code below and test it out
// document.addEventListener("click", function (e) {
//   console.log(e.target);
// });

// "", '' , ``

const a = "Bikal";

console.log("Hi my name is " + a);

console.log("Hi my name is " + a);

console.log("That's my name");

console.log('That"s my name');

console.log(`Hi my name is ${a}`);

console.log(`The addition of 2 and 3 is ${2 + 3}`);
