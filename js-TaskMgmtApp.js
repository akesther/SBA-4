// SBA-4
// Task Management App

let taskInput = document.getElementById("taskInput");
let addTaskButton = document.getElementById("addTaskButton");
let taskList = document.getElementById("taskList");

let taskName = document.getElementById("taskName");
let category = document.getElementById("category");
let landry = document.getElementById("landry");
let Work = document.getElementById("Work");
let family = document.getElementById("family");
let taskStatus = document.getElementById("status");
let notSatarted = document.getElementById("notSatarted");
let started = document.getElementById("started");
let done = document.getElementById("done");
let deadline = document.getElementById("deadline");

let tasks = [];

let tast = {
  taskName: "",
  taskCat: "",
  taskDate: "",
  taskStatus: "",
};

addTaskButton.addEventListener("click", function () {
  let taskNameText = taskName.value;
  let categoryText = category.value;
  let statusText = taskStatus.value;
  let taskDateText = deadline.value;

  if (taskNameText === "") {
    alert("Please enter a task name");
  } else {
    tast.taskName = taskNameText;
    tast.taskCat = categoryText;
    tast.taskStatus = statusText;
    tast.taskDate = taskDateText;

    tasks.push(tast);
    // console.log(tasks);

    // lihtml.innerText = taskText;

    taskList.innerHTML = '';

    for (let i = 0; i < tasks.length; i++) {
      let lihtml = document.createElement("li");
      const task = tasks[i];

      // create the html elements and append the task to the html elements

      let taskNamespan = document.createElement("span");
      let taskCatspan = document.createElement("span");
      let taskDatespan = document.createElement("span");
      let taskStatusspan = document.createElement("span");

      taskNamespan.innerText = task.taskName;
      taskCatspan.innerText = task.taskCat;
      taskDatespan.innerText = task.taskDate;
      taskStatusspan.innerText = task.taskStatus;

      lihtml.appendChild(taskNamespan);
      lihtml.appendChild(taskCatspan);
      lihtml.appendChild(taskDatespan);
      lihtml.appendChild(taskStatusspan);

      taskList.appendChild(lihtml);

    }
  }
});



taskList.addEventListener("click", function (event) { 
  if (event.target.tagName === "LI") {
    // removes a list item from the list ul
    taskList.removeChild(event.target);
    tasks.pop;
  }
});























