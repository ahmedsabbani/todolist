const inputbox = document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");
function addTask(){
    if(inputbox.value === ''){
        alert("You must write something!");
    }else{
        let li = document.createElement("li");//Creates a new HTML element in memory
        li.innerHTML = inputbox.value;
        listcontainer.appendChild(li);//Adds a new node (element, text, etc.) as the last child of a specified parent node. ex of ul and li
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";  //\u00d7 is used to insert  a special character (specifically, the multiplication sign X into an HTML element using its Unicode representation .
        li.appendChild(span);
        }
    inputbox.value = "";
    saveDate()
}
listcontainer.addEventListener("click", function(e){

    if(e.target.tagName === "LI"){ //Refers to the element that triggered the event (i.e., the element the user interacted with)
        e.target.classList.toggle("checked"); //The toggle() method adds or removes a class based on its current presence .
        saveDate()
    } else if(e.target.tagName === "SPAN"){
         e.target.parentElement.remove();
         saveDate()
    }
},false);// false used to express that even with start from the bottom to the top


function saveDate(){
    localStorage.setItem("data", listcontainer.innerHTML);// steItem is associative table data=key and listcontainer.innerHTML = value use for local storage 
}
function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data");
}
showTask()