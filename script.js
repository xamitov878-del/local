let elEmail = document.querySelector(".email");
let elPassword = document.querySelector(".password");
let elSaveBtn = document.querySelector(".save");
let elSeeBtn = document.querySelector(".see");
let elTitle = document.querySelector(".saqlandi");

elSaveBtn.addEventListener("click", () => {
    let log = {
        Email: elEmail.value,
        Password: elPassword.value,
    };

    localStorage.setItem("log", JSON.stringify(log));
    elTitle.textContent = "Save"
});

elSeeBtn.addEventListener("click", () => {
    let malumotlar = JSON.parse(localStorage.getItem("log"));
    console.log(malumotlar);
    
    elTitle.innerHTML = `<h2>${malumotlar.Email}</h2> <p>${malumotlar.Password}</p>`;
});