var cookies = {
    instructions : "preheat oven to 350 degrees", bake: function(time) {
        console.log("baking the cookies");
        setTimeout(done,time)}
}
window.onload = function () {

    var button = document.getElementById("bake");

    button.onclick = function () {
        console.log("time to bake the cookies.");
        cookies.bake(2500)
    }

    done = function (){
        alert("cookies are ready, take them out to cool.");
        console.log("cooling the cookies.");
        setTimeout(function (){alert("cooling");},2000)
        cool = function() {
            alert("Cookies are cool, time ro eat!");
            button.src="https://media1.tenor.com/m/h0m2dBCAdh4AAAAC/sml-chef-pee-pee.gif"
        }
        setTimeout(cool,1000);
}}