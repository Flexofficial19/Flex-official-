const storyFile=document.getElementById("storyFile");
const uploadBox=document.getElementById("uploadBox");
const storyEditor=document.getElementById("storyEditor");
const storyPreview=document.getElementById("storyPreview");
const uploadBtn=document.getElementById("uploadStory");
const saveDraft=document.getElementById("saveDraft");

storyFile.addEventListener("change",()=>{

const file=storyFile.files[0];

if(!file)return;

const url=URL.createObjectURL(file);

uploadBox.style.display="none";
storyEditor.style.display="block";

if(file.type.startsWith("image/")){

storyPreview.innerHTML=`
<img src="${url}">
`;

}

else if(file.type.startsWith("video/")){

storyPreview.innerHTML=`
<video src="${url}" controls></video>
`;

}

});

document.getElementById("textTool").addEventListener("click",()=>{

alert("FLEX Text Tool");

});

document.getElementById("drawTool").addEventListener("click",()=>{

alert("FLEX Pen Tool");

});

document.getElementById("effectTool").addEventListener("click",()=>{

alert("FLEX Effects");

});

document.getElementById("stickerTool").addEventListener("click",()=>{

alert("FLEX Stickers");

});

document.getElementById("musicTool").addEventListener("click",()=>{

alert("FLEX Music");

});

document.getElementById("layoutTool").addEventListener("click",()=>{

alert("FLEX Layouts");

});

document.getElementById("aiCaptionTool").addEventListener("click",()=>{

alert("FLEX AI");

});

document.getElementById("moreTool").addEventListener("click",()=>{

alert("More FLEX Tools");

});

saveDraft.addEventListener("click",()=>{

localStorage.setItem("storyDraft","saved");

alert("Draft Saved");

});

uploadBtn.addEventListener("click",()=>{

const file=storyFile.files[0];

if(!file){

alert("Please select a photo or video");

return;

}

localStorage.setItem("myStory",URL.createObjectURL(file));

alert("Story Saved");

window.location.href="home.html";

});

const params=new URLSearchParams(window.location.search);

if(params.get("open")==="gallery"){

setTimeout(()=>{

storyFile.click();

},300);

}