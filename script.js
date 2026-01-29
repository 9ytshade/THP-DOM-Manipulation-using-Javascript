//Feature 1
//const feature1 = document.querySelector("footer");
//feature1.addEventListener("click", function() {
   // console.log("click");
//});


//feature 1-bis
const feature1 = document.querySelector("footer");
var clickCount = 0;
feature1.addEventListener("click", function() {
    clickCount += 1;
    console.log(`click number ${clickCount}`);
});

//feature 2
hamburger = document.querySelector(".navbar-toggler");

hamburger.addEventListener("click", function() {
    var navBar = document.querySelector("#navbarHeader");
    navBar.classList.toggle("collapse");
    console.log("toggled");
});

//festure 3
var htmlCard = document.querySelectorAll(".card")[0];
var editButton = htmlCard.querySelector(".btn-group .btn-outline-secondary");

editButton.addEventListener("click", function() {
    var textCard = htmlCard.querySelector(".card-text");
    textCard.style.color = "red";
});

//feature 4
var cssCard = document.querySelectorAll(".card")[1];
var editButton2 = cssCard.querySelector(".btn-group .btn-outline-secondary");

editButton2.addEventListener("click", function() {
    var textCard2 = cssCard.querySelector(".card-text");
    if (textCard2.style.color === "green") {
        textCard2.style.color = "";
    } else {
        textCard2.style.color = "green";
    }
});


//feature 5
var navBar = document.querySelector("header");
var bootstrapLink = document.querySelector('link[href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css"]');

navBar.addEventListener("dblclick", function() {
    if (bootstrapLink.disabled === true) {
        bootstrapLink.disabled = false;
    } else {
        bootstrapLink.disabled = true;
    }
});


//feature 6
var viewButtons = document.querySelectorAll(".btn-success");

for (let i = 0; i < viewButtons.length; i++) {
    viewButtons[i].addEventListener("mouseover", function() {
        var card = viewButtons[i].closest(".card");
        var cardText = card.querySelector(".card-text");
        var cardImage = card.querySelector(".card-img-top");
        if (cardText.style.display === "none") {
            cardText.style.display = "block";
            cardImage.style.width = "100%";
        } else {
            cardText.style.display = "none";
            cardImage.style.width = "20%";
        }
    });
};


//feature 7
var rightArrow = document.querySelector(".btn-secondary.my-2");
var cardsContainer = document.querySelector(".album .row");

rightArrow.addEventListener("click", function(event) {
    event.preventDefault();
    cardsContainer.appendChild(cardsContainer.firstElementChild);
});


//feature 8
var leftArrow = document.querySelector(".btn-primary.my-2");

leftArrow.addEventListener("click", function(event) {
    event.preventDefault();
    cardsContainer.insertBefore(cardsContainer.lastElementChild, cardsContainer.firstElementChild);
});


//feature 9

var pageLogo = document.querySelector(".navbar-brand");

pageLogo.setAttribute("tabindex", "0");
pageLogo.addEventListener("keydown", function(event) {
    var body = document.body;
    if (event.key === "a") {
        body.className = "col-4";
    } else if (event.key === "y") {
        body.className = "offset-md-4 col-4";
    } else if (event.key === "p") {
        body.className = "offset-md-8 col-4";
    } else if (event.key === "b") {
        body.className = "";
    }
});