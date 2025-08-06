// LOGIN
function login() {
  const username = document.getElementById("username").value.trim();
  if (username === "") {
    alert("Please enter your name.");
    return;
  }

  localStorage.setItem("loggedInUser", username);
  location.href = "vote.html";
}

// VOTING PAGE LOGIC
const candidates = ["Netish Kumar", "Tejashwi Yadav", "Prashant Kishor"];

window.onload = () => {
  if (location.pathname.includes("vote.html")) {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      alert("Please login first!");
      location.href = "index.html";
    } else {
      document.getElementById("user-name").innerText = user;
      displayCandidates();
      showVoteHistory();
    }
  }

  if (location.pathname.includes("index.html")) {
    showVoteHistorySummary(); // show vote summary on login page
  }
};

function displayCandidates() {
  const container = document.getElementById("candidates");
  const user = localStorage.getItem("loggedInUser");

  candidates.forEach(name => {
    const votes = localStorage.getItem(name) || 0;

    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${name}</h3>
      <p>Votes: <span id="${name}-count">${votes}</span></p>
      <button onclick="vote('${name}')">Vote</button>
    `;
    container.appendChild(div);
  });
}

function vote(candidate) {
  const user = localStorage.getItem("loggedInUser");

  if (localStorage.getItem(`voted_${user}`)) {
    alert("You have already voted!");
    return;
  }

  // Increase vote count
  const currentVotes = parseInt(localStorage.getItem(candidate) || "0");
  localStorage.setItem(candidate, currentVotes + 1);
  localStorage.setItem(`voted_${user}`, candidate);

  // Save in vote history
  const history = JSON.parse(localStorage.getItem("voteHistory") || "[]");
  history.push({ user: user, candidate: candidate });
  localStorage.setItem("voteHistory", JSON.stringify(history));

  document.getElementById(`${candidate}-count`).innerText = currentVotes + 1;
  alert(`Thanks ${user}, you voted for ${candidate}`);

  showVoteHistory(); // refresh vote list
}

function showVoteHistory() {
  const historyDiv = document.getElementById("vote-history");
  const history = JSON.parse(localStorage.getItem("voteHistory") || "[]");

  if (history.length === 0) {
    historyDiv.innerHTML = "<p>No votes yet.</p>";
    return;
  }

  let html = "<ul>";
  history.forEach(entry => {
    html += `<li><strong>${entry.user}</strong> voted for <strong>${entry.candidate}</strong></li>`;
  });
  html += "</ul>";
  historyDiv.innerHTML = html;
}

function showVoteHistorySummary() {
  const summaryDiv = document.getElementById("vote-history-summary");
  const history = JSON.parse(localStorage.getItem("voteHistory") || "[]");

  if (history.length === 0) {
    summaryDiv.innerHTML = "<p>No one has voted yet.</p>";
    return;
  }

  let html = "<ul>";
  history.forEach(entry => {
    html += `<li><strong>${entry.user}</strong> voted</li>`;
  });
  html += "</ul>";
  summaryDiv.innerHTML = html;
}

function logout() {
  localStorage.removeItem("loggedInUser");
  location.href = "index.html";
}
