fetch("articles.json")
  .then((response) => response.json())
  .then((result) => {
    result.length = 5;
    return result;
  })
  .then((articles) => {
    articles.forEach((article) => {
      let div = document.createElement("div");

      let title = document.createElement("h3");
      title.textContent = article.title;

      let desc = document.createElement("p");
      desc.textContent = article.description;

      div.appendChild(title);
      div.appendChild(desc);

      document.body.appendChild(div);
    });
  })
  .catch((error) => console.log(error));