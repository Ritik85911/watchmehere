const roles = [
"AI Mentor ",
"Web Developer ",
"Tech Enthusiast "
];

let roleIndex = 0;
let charIndex = 0;
let typingElement = document.getElementById("typing");
let deleting = false;

function typeEffect(){

let currentRole = roles[roleIndex];

if(!deleting){
typingElement.textContent = currentRole.substring(0,charIndex++);
}else{
typingElement.textContent = currentRole.substring(0,charIndex--);
}

let speed = deleting ? 50 : 100;

if(!deleting && charIndex === currentRole.length){

speed = 2000; // pause for 2 sec
deleting = true;

}

else if(deleting && charIndex === 0){

deleting = false;
roleIndex++;

if(roleIndex === roles.length){
roleIndex = 0;
}

}

setTimeout(typeEffect,speed);
}

typeEffect();