let plus = document.querySelectorAll(".plus");
let paragraph = document.querySelectorAll(".paragraph");
console.log(plus);
console.log(paragraph);
for( let i = 0; i<4; i++){
    plus[i].addEventListener("click", function(e){
        if(plus[i].src.includes("icon-plus.svg")){
            paragraph[i].style.display = "block";
            plus[i].src = "icon-minus.svg";
        }
        else{
            paragraph[i].style.display = "none";
            plus[i].src = "icon-plus.svg";
        }
    })
}