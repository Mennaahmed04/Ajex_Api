let recipes = [];
let searchInput = document.getElementById('searchInput')
getMeals('pizza')

function getMeals(meals){
    let myHttp = new XMLHttpRequest(); //1- instance

myHttp.open("get", `https://forkify-api.herokuapp.com/api/search?q=${meals}`); //2- establish connection

myHttp.send(); //3-send request

myHttp.responseType = "json"; //4- to convert to array

myHttp.addEventListener("load", function () {    //5- recieve response
    if(myHttp.status>=200 && myHttp.status<300){
        recipes = myHttp.response.recipes;
        document.querySelector('.alert-danger').classList.add('d-none')
       displayData()
    }
    else{
        let errorMsg= myHttp.response
        document.querySelector('.alert-danger').innerHTML=errorMsg.error
        document.querySelector('.alert-danger').classList.remove('d-none')
    }

});
}

function displayData() {
  let box = "";
  for (let i = 0; i < recipes.length; i++) {
    box += `
        <div class="col-md-3 my-3">
            <div class="inner shadow-lg rounded-3">
               <img class="w-100" src="${recipes[i].image_url}" alt="">
               <h3 class="p-3">${recipes[i].title.split(' ',2).join(' ')}</h3>
            </div>
         </div>
        `;
  }
  document.getElementById("myRow").innerHTML = box;
}


searchInput.addEventListener('input', function(){
    getMeals(searchInput.value)
})