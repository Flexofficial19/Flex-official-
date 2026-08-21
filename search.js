const input = document.getElementById("searchInput");
const cards = document.querySelectorAll(".search-card");

input.addEventListener("input",()=>{

const value=input.value.toLowerCase();

cards.forEach(card=>{

const name=card.dataset.name.toLowerCase();

card.style.display=name.includes(value)?"block":"none";

});

});

const searchInput = document.getElementById("searchInput");

if (searchInput) {

const items = document.querySelectorAll(".trend-list span,.grid-item");

searchInput.addEventListener("keyup", () => {

const value = searchInput.value.toLowerCase();

document.querySelectorAll(".trend-list span").forEach(tag => {

tag.style.display = tag.textContent.toLowerCase().includes(value)
? "inline-flex"
: "none";

});

});

}