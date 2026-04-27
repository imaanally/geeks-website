const header = document.querySelector("header");
header.style.backgroundColor = 'blue'


const button = document.querySelector("#submit-button") 
let fullName;
let email;
let message;

button.addEventListener("click", (event) => {
  // prevent form from refreshing page
  event.preventDefault();

  fullName = document.querySelector("#full-name").value;

  email = document.querySelector("#email").value;

  message = document.querySelector("#message").value;
  h1.textContent = fullName;
  headerParagrapgh.textContent = message;
 
})


const h1 = document.querySelector("h1")

const headerParagrapgh = document.querySelector("#header-p")






