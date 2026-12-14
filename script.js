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

// Partie A
// Écris ton code sous cette ligne
console.log(cats);

// Étape 1
console.log(`${cats.length} chats à adopter`);

// Étape 2
const cardsContainer = document.querySelector(".cards");
console.log(cardsContainer);

const adoptedCount = document.querySelector("#adopted-count");
console.log(adoptedCount);


// Partie B
// Pour un chat
//   let card = `
//   <figure class="card">
//   <img class="card-img" src="${cats[0].picture}" alt="${cats[0].name}">
//   <figcaption class="card-body">
//     <h2 class="card-title">${cats[0].name}</h2>
//     <p class="card-age">${cats[0].age} ans</p>
//     <button class="card-button">Adopter</button>
//   </figcaption>
// </figure>
//   `

//   cardsContainer.insertAdjacentHTML('afterbegin', card)

function createCard(cat) {

  let card = `<figure class="card">
  <img class="card-img" src="${cat.picture}" alt="${cat.name}">
  <figcaption class="card-body">
    <h2 class="card-title">${cat.name}</h2>
    <p class="card-age">${cat.age} ans</p>
    <button class="card-button">Adopter</button>
  </figcaption>
</figure>
  `

  cardsContainer.insertAdjacentHTML('afterbegin', card)

  const cardButton = document.querySelector(".card-button");
  console.log(cardButton);

  const cardFigure = document.querySelector("figure");
  
  cardButton.addEventListener('click', function() {
        cat.isAdopted = true;
        cardFigure.classList.add('adopted');
        cardButton.disabled = true;
  }) 
}

  cats.forEach(cat => {
    createCard(cat)
  });


  function updateAdoptedCount() {
    let adoptedCats = cats.filter((cat) => cat.isAdopted === true);
    console.log(adoptedCats);
    
    
  }

  updateAdoptedCount();