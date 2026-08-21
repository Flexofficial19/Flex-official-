const media = document.getElementById("media");
const preview = document.getElementById("preview");

media.addEventListener("change", () => {

preview.innerHTML = "";

const file = media.files[0];

if(!file) return;

const url = URL.createObjectURL(file);

if(file.type.startsWith("image")){

preview.innerHTML =
`<img src="${url}" class="preview-img">`;

}else{

preview.innerHTML =
`<video src="${url}" controls class="preview-video"></video>`;

}

});

document.getElementById("publishBtn").onclick = () => {

alert("Post Published 🚀");

};