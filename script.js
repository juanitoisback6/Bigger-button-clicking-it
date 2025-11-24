const growBtn = document.getElementById("growBtn");


let width = 50;


growBtn.addEventListener("click", ()=>{

width = width * 1.5;
console.log(width);

if (width<500){ 

   growBtn.style.width = `${width}px`;
growBtn.style.height = `${width}px`;       
}



})