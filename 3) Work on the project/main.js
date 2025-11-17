let inpTodo = document.getElementById("inpTodo");
let todoBtn = document.getElementById("todoBtn");
let taskList = document.getElementById("taskList");
let result = document.querySelector(".result");

let countTodo = 0;
result.textContent = `У вас есть ${countTodo} задачи`;

todoBtn.addEventListener("click", () => {
  const text = inpTodo.value;

  if (!text) return;

  let li = document.createElement("li");
  let p = document.createElement("p");

  let buttonDone = document.createElement("button");
  let buttonDelete = document.createElement("button");

  p.textContent = text;

  buttonDone.textContent = "Done";
  buttonDone.classList.add("doneBtn");

  buttonDelete.textContent = "Delete";

  li.append(p, buttonDone, buttonDelete);
  taskList.appendChild(li);
  inpTodo.value = "";

  countTodo++;
  result.textContent = `У вас есть ${countTodo} задачи`;

  buttonDelete.addEventListener("click", () => {
    li.remove();
    countTodo--;
    result.textContent = `У вас есть ${countTodo} задачи`;
  });

  buttonDone.addEventListener("click", () => {
    if (li.classList.contains("dane")) {
      li.classList.remove("dane");
    } else {
      li.classList.add("dane");
    }
  });
});
