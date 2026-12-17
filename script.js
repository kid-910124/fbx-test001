const repositoryList = document.querySelector("#repository-list");
const repositoryStatus = document.querySelector("#repository-status");

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data.repositories)) {
      throw new Error("Repository data is not in the expected format");
    }

    const fragment = document.createDocumentFragment();
    for (const repository of data.repositories) {
      const item = document.createElement("li");
      item.className = "repository";

      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;

      const description = document.createElement("p");
      description.textContent = repository.description;

      item.append(link, description);
      fragment.append(item);
    }

    repositoryList.replaceChildren(fragment);
    repositoryStatus.textContent = data.repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    repositoryStatus.textContent =
      "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
