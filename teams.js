feature/team-roaster :

const teams = [
  "Team ByteBuilders (4 Members - CSE)",
  "Team NullPointers (3 Members - ISE)",
  "Team CloudNinjas (4 Members - ECE)"
];
const teamList = document.getElementById("team-list");
teams.forEach(team => {
  const li = document.createElement("li");
  li.textContent = team;
  teamList.appendChild(li);
});
