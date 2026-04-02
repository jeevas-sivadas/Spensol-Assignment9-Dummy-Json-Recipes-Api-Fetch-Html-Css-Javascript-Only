const output = document.querySelector("#output");

fetch("https://dummyjson.com/recipes?limit=100")
  .then((res) => {
    if (!res.ok) {
      output.textContent = "Failed to load recipes ❌";
      return;
    }
    return res.json();
  })
  .then((data) => {
    if (!data) return;

    const recipes = data.recipes;

    for (let i = 0; i < recipes.length; i++) {
      const p = recipes[i];

      const card = document.createElement("div");
      card.classList.add("product-card");

      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;

      const title = document.createElement("h2");
      title.textContent = p.name;

      const cuisine = document.createElement("p");
      cuisine.textContent = "🍽 " + p.cuisine;

      const time = document.createElement("p");
      time.textContent =
        "⏱ " + (p.prepTimeMinutes + p.cookTimeMinutes) + " mins";

      const rating = document.createElement("p");
      rating.textContent = "⭐ " + p.rating;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(cuisine);
      card.appendChild(time);
      card.appendChild(rating);

      output.appendChild(card);
    }
  })
  .catch(() => {
    output.textContent = "Something went wrong ⚠️";
  });
