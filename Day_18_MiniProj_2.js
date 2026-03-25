let inputEl = document.getElementById("source-input");
let paraEl = document.getElementById("output-mirror");

inputEl.addEventListener("keydown",function(e){
    if(e.key === "q" || e.key === "Q"){
        e.preventDefault();
        console.log("Q is restricted");
    }
});

inputEl.addEventListener("keyup", function(e){
    paraEl.textContent = e.target.value;
});