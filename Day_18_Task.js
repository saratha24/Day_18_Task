let btn = document.getElementById("color-btn")

let boxx = document.getElementById("box")

btn.addEventListener("click", function(){
    boxx.style.backgroundColor ="red"
});

let input_key = document.getElementById("text-input");
input_key.addEventListener("keyup", function(e){
    console.log("Input Value:", e.target.value)
})

let form = document.getElementById("myForm");
form.addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Form submission blocked")
});

const box = document.getElementById("box");
box.addEventListener("mouseover", function(){
    box.style.border = "2px solid black";
});

box.addEventListener("mouseout", function(){
    box.style.border = "";
})