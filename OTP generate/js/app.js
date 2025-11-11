const switchBtnTogglar = document.getElementById("switch-btn-toggler");


//event handler

switchBtnTogglar.addEventListener("click",function(){
    var root = document.querySelector(":root");
    root.style.setProperty("--theme-bg", "green");
});