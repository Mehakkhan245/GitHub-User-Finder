async function getUser() {
  let username = document.getElementById("username").value;
  let message = document.getElementById("message");
  let card = document.getElementById("userCard");
  if (username === "") {
    message.innerText = "Please enter a username";
    card.classList.add("hidden");
    return;
  }
  try {
    message.innerText = "Loading...";
    let response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      throw new Error("User not found");
    }
    let data = await response.json();
    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("name").innerText = data.name || "No Name";
    document.getElementById("login").innerText = "@" + data.login;
    document.getElementById("followers").innerText = "Followers: " + data.followers;
    document.getElementById("following").innerText = "Following: " + data.following;
    document.getElementById("repos").innerText = "Repos: " + data.public_repos;
    document.getElementById("profileLink").href = data.html_url;
    message.innerText = "";
    card.classList.remove("hidden");
  } catch (error) {
    message.innerText = error.message;
    card.classList.add("hidden");
  }
}