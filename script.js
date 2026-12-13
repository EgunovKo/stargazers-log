async function renderStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status})`);
    }

    const events = await response.json();
    for (const event of events) {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    }

    status.textContent = events.length ? "" : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not display starred repositories:", error);
    status.textContent = "Starred repositories could not be loaded.";
  }
}

renderStarredRepositories();
