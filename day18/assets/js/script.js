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
const todoArray = [];

// todo id
let id = 1;

const renderCompletion = () => {
  lastChildCompletion.textContent = todoArray.length;
};

function renderList() {
  todoList.innerHTML = "";

  todoArray.forEach((todo) => {
    console.log(todo);
    todoList.innerHTML += `<div class="todo" dataset-id="${todo.id}">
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

console.log(todoArray);
renderCompletion();
renderList();

// "", '' , ``

const a = "Bikal";

console.log("Hi my name is " + a);

console.log("Hi my name is " + a);

console.log("That's my name");

console.log('That"s my name');

console.log(`Hi my name is ${a}`);

console.log(`The addition of 2 and 3 is ${2 + 3}`);
