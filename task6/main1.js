const getData = (apiLink) => {
  return new Promise((resolve, reject) => {
    let myRequest = new XMLHttpRequest();
    myRequest.onload = function () {
      if (this.readyState === 4 && this.status === 200) {
        resolve(JSON.parse(this.responseText));
      } else {
        reject(Error("Data Not Found"));
      }
    };
    myRequest.open("GET", apiLink);
    myRequest.send();
  });
};

getData("articles.json")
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