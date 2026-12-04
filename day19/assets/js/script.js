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
          <input class="task" value="${todo.id}: ${todo.task}" readonly/>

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

  if (
    currentTarget.getAttribute("id") === "editBtn" &&
    currentTarget.textContent === "Edit"
  ) {
    console.log(true);

    currentTarget.textContent = "Save";

    const inputElement = document.createElement("input");
    inputElement.value = currentTask.textContent;

    currentTask.replaceWith(inputElement);
  } else {
    console.log(currentTarget);
    const newDiv = document.createElement("div");

    // const currentTask = currentTarget.parentElement.previousElementSibling;

    console.log("new current task", currentTask);

    newDiv.textContent = currentTask.value;

    todoArray.forEach((todo) => {
      if (todo.id === todoId) {
        todo.task = currentTask.textContent;
      }
    });

    currentTask.replaceWith(newDiv);

    currentTarget.textContent = "Edit";
  }

  if (currentTarget.getAttribute("id") === "deleteBtn") {
    todoArray = todoArray.filter((todo) => {
      return todo.id !== todoId;
    });
  }

  todoList.innerHTML = "";
  renderList();
  renderCompletion();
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
