// HTML Elements
var siteName = document.getElementById('siteName');
var urlSite = document.getElementById('urlSite');
var nameMessage = document.getElementById('nameMsg');
var urlMessage = document.getElementById('urlMsg');



// app variables 
var bookMark=[];
var nameRegex = /^[a-zA-Z][a-zA-Z0-9]{2,15}$/;
var urlRegex =/^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[a-zA-Z0-9-._~:\/?#\[\]@!$&'()*+,;%=]*)?$/
   



if(localStorage.getItem("bookMark")){
    bookMark=JSON.parse(localStorage.getItem("bookMark"))
    display()
}else{
    bookMark=[]
}

//functions

//create bookmark
function addMark(){
    if(validate(nameRegex,siteName)&&validate(urlRegex, urlSite)){
    var Book = {
        name: siteName.value,
        site: urlSite.value
    }
    bookMark.push(Book);
    localStorage.setItem("bookMark",JSON.stringify(bookMark));
    clear();
    display();
   
    siteName.classList.remove("is-valid");
    urlSite.classList.remove("is-valid");


   
}

}
//clear inputs after click on button submit
function clear(){
    siteName.value = null;
    urlSite.value = null;
}

//diplay the bookmark in the table 
function display(){
    var marks = "";
    
    for(var i = 0 ; i < bookMark.length ; i++){
        marks += `  <tr>
                        <td>${i+1}</td>
                        <td>${bookMark[i].name}</td>
                        <td><button onclick='visitUrl(${i})' class=" btn btn-warning "><i class="fa-solid fa-eye pe-2"></i>
                        visit 
                        </button>
                        </td>
                        <td><button onclick='deleteMark(${i})' class=" btn btn-danger"><i class="fa-solid fa-trash-can pe-2"></i>
                          delete
                            </button></td>
                       </tr>`  
   
}
                       document.getElementById('markBody').innerHTML = marks;
    

}

//delete 
function deleteMark(index){
    bookMark.splice(index,1);//delete item
    localStorage.setItem("bookMark",JSON.stringify(bookMark));//update it in storage
    display(); //display it after deleted item


}
//visit the url value of site input
function visitUrl(index) {
    // 1. Get the site address
   var url = bookMark[index].site;

    // 2. CHECK and ADD the necessary protocol (http:// or https://)
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        // If the protocol is missing, add 'http://' by default
        url = 'http://' + url;
    }

    // 3. Open the full URL in a new tab
    window.open(url, '_blank');
}

function validate(regex,element){
    if(regex.test(element.value)){
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.add("d-none")
        return true;
        


    }else{
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        element.nextElementSibling.classList.remove("d-none")
       return false;

    }
    
}




