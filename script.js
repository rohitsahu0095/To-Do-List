let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click" , function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    item.appendChild(delBtn);

    ul.append(item);
    inp.value = "";
});



// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click" , function(){

//         let par = delBtn.parentElement;
//         console.log(par);
//         par.remove();
//     });
// };



// ul.addEventListener("click", function(event) {
//     if (event.target.tagName === "BUTTON" && event.target.classList.contains("delete")) {
//         event.target.parentElement.remove();
//     }
// });



ul.addEventListener("click" , function(event) {
    if(event.target.nodeName == "BUTTON"){
        let par = event.target.parentElement;
        par.remove();
        // console.log("item deleted");
    }
});