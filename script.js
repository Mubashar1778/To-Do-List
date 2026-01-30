const inputbox = document.querySelector(".inpu");
const inputbutton = document.querySelector(".butt");
const alltasks = document.querySelector(".tasks");
const inum = document.querySelector("#numb");
const footerbtn = document.querySelector(".foot-butt");

let arr = [];

inputbutton.addEventListener('click',() => {
    let usertask = inputbox.value.trim();
    if(usertask === "")return;

    let newtasks = document.createElement("li");

     let textc = document.createElement("span");
    textc.innerText = usertask;
    textc.classList.add("textcon");

     let btncontain = document.createElement("div");
    btncontain.classList.add("main-butn");

     let delbtn = document.createElement("Button");
    delbtn.innerText = "✖";
    delbtn.classList.add("deleted");

    delbtn.addEventListener('click', () => {
         newtasks.remove();
        const index = arr.indexOf(usertask); 
        if (index > -1) arr.splice(index, 1); 
        inum.textContent = arr.length;  
    });
    
    let compelbtn = document.createElement("Button");
    compelbtn.innerText = "Complete";
    compelbtn.classList.add("completed");

    compelbtn.addEventListener('click', () => {
    newtasks.classList.toggle("task-completed"); 

    if (newtasks.classList.contains("task-completed")) {
        compelbtn.innerText = "✔ Completed";
    } else {
        compelbtn.innerText = "Complete";
    }
});



    newtasks.appendChild(textc);
    btncontain.appendChild(delbtn);
    btncontain.appendChild(compelbtn);

    arr.push(usertask);
    inum.textContent = arr.length;
    alltasks.appendChild(newtasks);
    newtasks.appendChild(btncontain);
    

    inputbox.value = "";
});

inputbox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        inputbutton.click(); 
    }
});



footerbtn.addEventListener('click', () => {
    window.location.reload();
});
