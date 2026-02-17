const API = "AKfycbzlYWahdBjXqojUzUEpxZOyxwyTCuD-IeL4Cnxb2UEc-iMy4ZPcKqRGOBxQPhLa5rzO-A";

let currentUser = null;

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const response = await fetch(API, {
    method: "POST",
    body: new URLSearchParams({
      action: "login",
      username: username,
      password: password
    })
  });

  const data = await response.json();

  if (data.success) {
    currentUser = data;
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("xpDisplay").innerText = "XP: " + data.xp;
    loadTasks();
    loadLeaderboard();
  } else {
    alert("Invalid login");
  }
}

async function loadTasks() {
  const response = await fetch(API, {
    method: "POST",
    body: new URLSearchParams({ action: "getTasks" })
  });

  const tasks = await response.json();
  let html = "";

  for (let i = 1; i < tasks.length; i++) {
    html += `
      <div>
        ${tasks[i][1]} (XP: ${tasks[i][3]})
        <button onclick="submitTask(${tasks[i][0]})">Submit</button>
      </div>
    `;
  }

  document.getElementById("tasks").innerHTML = html;
}

async function submitTask(taskID) {
  await fetch(API, {
    method: "POST",
    body: new URLSearchParams({
      action: "submitTask",
      userID: currentUser.userID,
      taskID: taskID
    })
  });

  alert("Submitted! Waiting for approval.");
}

async function loadLeaderboard() {
  const response = await fetch(API, {
    method: "POST",
    body: new URLSearchParams({ action: "getLeaderboard" })
  });

  const users = await response.json();
  users.sort((a,b) => b[4] - a[4]);

  let html = "";
  for (let i = 1; i < users.length; i++) {
    html += `<div>${users[i][1]} - XP: ${users[i][4]}</div>`;
  }

  document.getElementById("leaderboard").innerHTML = html;
}
