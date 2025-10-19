const form = document.getElementById("feedback-form");
const feedbackDisplay = document.getElementById("feedback-display");
const tooltip = document.getElementById("tooltip");
const commentBox = document.getElementById("comments");
const commentCount = document.getElementById("comment-count");


form.addEventListener("click", function(event) {
  event.stopPropagation(); 
});


commentBox.addEventListener("input", function() {
  const current = commentBox.value.length;
  const max = commentBox.maxLength || 300;
  commentCount.textContent = current + " / " + max;
});


form.addEventListener("mouseover", function(event) {
  const target = event.target;
  if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
    const message = target.getAttribute("data-tooltip");
    if (message) {
      tooltip.textContent = message;
      tooltip.hidden = false;
    }
  }
});

form.addEventListener("mouseout", function() {
  tooltip.hidden = true;
});

form.addEventListener("mousemove", function(event) {
  if (!tooltip.hidden) {
    tooltip.style.left = event.clientX + "px";
    tooltip.style.top = event.clientY + "px";
  }
});


form.addEventListener("submit", function(event) {
  event.preventDefault();   
  event.stopPropagation();  

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const comments = commentBox.value.trim();

  let valid = true;

  if (name === "") {
    document.getElementById("name-error").textContent = "Name is required.";
    valid = false;
  } else {
    document.getElementById("name-error").textContent = "";
  }

  if (email === "") {
    document.getElementById("email-error").textContent = "Email is required.";
    valid = false;
  } else if (!email.includes("@")) {
    document.getElementById("email-error").textContent = "Please enter a valid email.";
    valid = false;
  } else {
    document.getElementById("email-error").textContent = "";
  }

  if (comments === "") {
    document.getElementById("comments-error").textContent = "Comments are required.";
    valid = false;
  } else {
    document.getElementById("comments-error").textContent = "";
  }


  if (!valid) return;


  const newCard = document.createElement("div");
  newCard.className = "feedback-card";
  newCard.innerHTML =
    "<strong>" + escapeHtml(name) + "</strong> — <em>" + escapeHtml(email) + "</em>" +
    "<p>" + escapeHtml(comments) + "</p>";

  feedbackDisplay.prepend(newCard);


  form.reset();
  commentCount.textContent = "0 / 300";
  tooltip.hidden = true;
});


function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
