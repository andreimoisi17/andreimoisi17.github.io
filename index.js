var homeButton = document.getElementById('home')
var motto = document.getElementById('motto');

homeButton.innerHTML = 'Hello Modificat'
motto.innerHTML = 'Hello <strong>World</strong>!';
motto.style.color = "red"
motto.style.fontSize = "30px"

// motto.onclick = function() {
//     alert("You cliked on motto!");

// }

// motto.onclick = function(){
//     var h2 = document.getElementsByTagName("h2")
//     h2[0].style.color = "red";
// }

motto.addEventListener("click", function(){
    console.warn("Motto clicked!");
    motto.style.color = "blue";
})

motto.addEventListener("click", function(){
     var h2 = document.getElementsByTagName("h2")
     h2[0].style.color = "green";
})