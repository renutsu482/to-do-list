const inputBox = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");
const addButton = document.querySelector(".add-btn");

addButton.addEventListener("click", function(){
    if(inputBox.value==""){
        alert("Geçerli Bir Değer Girer Misin?");
    }else{
        let li = document.createElement("li");
        li.textContent= inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.className = "span";
        span.textContent = "x";
        li.appendChild(span)
    }

    inputBox.value = "";
    data();
})

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        data();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        data();
    }
})
 

function data(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}


showTask();