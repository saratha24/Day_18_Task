const image = document.getElementById("toggle-img");
image.addEventListener("click", function(){
    let currentImg = image.src;
    let altImg = image.getAttribute("data-alt-src");
    if(currentImg.includes("image1")){
        image.src = altImg ;
    } 
    else{
        image.src = "image1.jpg";
    }
    console.log("clicked")
});

