
// Store a reference to all the <li> elements in a variable
// Iterate through the <li> elements and attach a click event listener to each one
// The event listener should toggle the "done" class on the clicked list item
const listItems = document.querySelectorAll("li");
function toggleDone(e) {
    if (!e.target.className) {
        e.target.className = "done";
    } else {
        e.target.className = "";
    }
}
listItems.forEach((item) => {
    item.addEventListener("click", toggleDone);
});



// Store a reference to the <h1> in a variable
const myHeading = document.querySelector("h1");
// Toggle the text content of the <h1>
const originalText = myHeading.textContent;
function toggleHeading() {
    if (myHeading.textContent !== originalText) {
        myHeading.textContent = originalText;
    } else {
        myHeading.textContent = "Hello, Jimmy!";
    }
}
myHeading.addEventListener("click", toggleHeading);

// Store a reference to the <img> in a variable
// Toggle the image source between "images/firefox-icon.jpg" and "images/edge-icon.jpg"
const myImage = document.querySelector("img");
myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/firefox-icon.jpg") {
        myImage.setAttribute("src", "images/edge-icon.jpg");
    } else {
        myImage.setAttribute("src", "images/firefox-icon.jpg");
    }
});

let myButton = document.querySelector("button");
myButton.addEventListener("click", setUserName);
function setUserName() {
    let myName = null;
    while (!myName) {
        myName = prompt("Please enter your name.");
    }
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
}
if (!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Mozilla is cool, ${storedName}`;
}