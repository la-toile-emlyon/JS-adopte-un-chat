const cats = [
  { name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300" },
  { name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301" },
  { name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302" },
  { name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303" },
  { name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304" },
  { name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305" },
];

// Écris ton code sous cette ligne
console.log(`il y a ${cats.length} chats à adopter`);

const cardsContainer = document.querySelector('.cards');
let adoptedCountContainer = document.getElementById('adopted-count');
let adoptedCount = 0;  



function createCards(cat) {
  let card = `<figure class="card ${cat.isAdopted ? "adopted" : ""}">
                <img class="card-img" src="${cat.picture}" alt="${cat.name}">
                <figcaption class="card-body">
                  <h2 class="card-title">${cat.name}</h2>
                  <p class="card-age">${cat.age} ans</p>
                  <button class="card-button" data-id="btn-${cat.name}">
                    ${cat.isAdopted ? "Adopté" : "Adopter"}
                  </button>
                </figcaption>
              </figure>`
  cardsContainer.insertAdjacentHTML("beforeend", card);
  
  let adoptBtn = document.querySelector(`.card-button[data-id="btn-${cat.name}"]`);
  
  adoptBtn.addEventListener("click", function() {
  
    if (cat.isAdopted){
      cat.isAdopted = false;
      adoptBtn.textContent = "Adopter";
      adoptBtn.closest(".card").classList.remove('adopted')

    } else if (!cat.isAdopted){
      cat.isAdopted = true;
      adoptBtn.textContent = "Adopté";
      adoptBtn.closest(".card").classList.add('adopted')
    }      
    adoptedCount = cats.filter(c => c.isAdopted).length
    adoptedCountContainer.innerHTML = `${adoptedCount} chats adoptés`; 
  })
}


function renderCards(catList) {
  cardsContainer.innerHTML="";
  catList.forEach(cat => {
    createCards(cat)
  })
};

renderCards(cats)

let triAll = document.getElementById("filter-all");
let triKittens = document.getElementById("filter-kittens");
let triAvailable = document.getElementById("filter-available");

triAll.addEventListener("click", function(){
   renderCards(cats);
  setActiveFilter(triAll);
})

triKittens.addEventListener("click", function(){
  let kittens = cats.filter((cat) => cat.age < 2);
  setActiveFilter(triKittens)
  renderCards(kittens);
  console.log(kittens);
  
})

triAvailable.addEventListener("click", function(){
  let available = cats.filter((cat) => !cat.isAdopted)
  renderCards(available);
  setActiveFilter(triAvailable);
})

function setActiveFilter(clickedBtn) {
  let btns = document.querySelectorAll(".filter-button")
  btns.forEach(btn => {
    btn.classList.remove('active');
  })
  clickedBtn.classList.add('active');
}

