document.getElementById("commentForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let avatar = document.getElementById("avatar").value;
    let comment = document.getElementById("comment").value;
    name = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    if (name.charAt(0) !== name.charAt(0).toUpperCase()) {
      alert("Имя должно начинаться с большой буквы!");
      return;
    }
    if (avatar === "") {
      alert("Введите ссылку на аватар!");
      return;
    }
    if (comment === "") {
      alert("Введите комментарий!");
      return;
    }
    let output = document.getElementById("output");
    // output.innerHTML += "<p>Имя: " + name + "</p>" + "<img src=" + avatar + " alt='Аватар'>" +
    //                    "<p>Комментарий: " + comment + "</p>";
    output.innerHTML += `
    <div class="line">
      <img src="${avatar}" alt="avatar"></img>
      <p>${name}</p>
    </div>
    <p>Коментарий: ${comment}</p>
    `;
  });