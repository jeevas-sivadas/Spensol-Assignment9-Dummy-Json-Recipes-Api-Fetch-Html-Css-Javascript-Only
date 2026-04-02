const output = document.querySelector("#output");

fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    for (let i = 0; i < data.length; i++) {
      const p = data[i];

      const card = document.createElement("div");
      card.classList.add("product-card");

      const img = document.createElement("img");
      img.src = p.image;

      const title = document.createElement("h2");
      title.textContent = p.title;

      const price = document.createElement("p");
      price.textContent = p.price;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(price);

      output.appendChild(card);
    }
  });
