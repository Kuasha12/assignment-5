console.log("login javascript");

document.getElementById("sign in-btn").addEventListener("click", function () {
  const textInput = document.getElementById("input-text");
  const word = textInput.value;
  console.log(word);

  const inputPin = document.getElementById("input-pin");
  const pin = inputPin.value;
  console.log(pin);
  if (word == "admin" && pin == "admin123") {
    alert("sign in success");

    window.location.replace("home.html");
  } else {
    alert("sign in Failed");
    return;
  }
});

const container = document.getElementById("issues-container");

fetch("issues.json")
  .then((res) => res.json())
  .then((result) => {
    const issues = result.data;

    container.innerHTML = "";

    issues.forEach((issue) => {
      const labels = issue.labels
        .map((label) => {
          return `<span class="badge badge-outline">${label}</span>`;
        })
        .join("");

      const statusBadge =
        issue.status === "open" ? "badge-success" : "badge-secondary";

      const priorityBadge =
        issue.priority === "high"
          ? "badge-error"
          : issue.priority === "medium"
            ? "badge-warning"
            : "badge-info";

      const card = `
      
      <div class="card bg-white shadow">
        <div class="card-body">

          <div class="flex justify-between">

            <span class="badge ${statusBadge}">
              ${issue.status.toUpperCase()}
            </span>

            <span class="badge ${priorityBadge}">
              ${issue.priority.toUpperCase()}
            </span>

          </div>

          <h2 class="card-title text-sm">
            ${issue.title}
          </h2>

          <p class="text-xs text-gray-500">
            ${issue.description.slice(0, 80)}...
          </p>

          <div class="flex gap-2 mt-3 flex-wrap">
            ${labels}
          </div>

          <p class="text-xs text-gray-400 mt-3">
            #${issue.id} by ${issue.author}
          </p>

          <p class="text-xs text-gray-400">
            ${new Date(issue.createdAt).toLocaleDateString()}
          </p>

        </div>
      </div>
      
      `;

      container.innerHTML += card;
    });
  });
