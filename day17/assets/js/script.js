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

const todoList = [{ id: 1, task: "task 1" }];
let id = 1;

lastChildCompletion.textContent = todoList.length;
