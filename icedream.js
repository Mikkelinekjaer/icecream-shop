// ARRAY

const iceCreams = [
  {
    name: "Vanilje",
    price: 20,
    image: "vanilla.jpg",
  },
  {
    name: "Chokolade",
    price: 22,
    image: "chocolat.jpg",
  },
  {
    name: "Jordbær",
    price: 21,
    image: "strawberry.jpg",
  },
];

// ELEMENTER
const productContainer = document.getElementById("products");
const statusText = document.getElementById("status");
const message = document.getElementById("message");

// TID
const now = new Date();
const hour = now.getHours();

let isOpen = false;

if (hour >= 10 && hour <= 20) {
  statusText.textContent = "🟢 Butikken er åben!";
  isOpen = true;
} else {
  statusText.textContent = "🔴 Butikken er lukket!";
}

// LOOP
iceCreams.forEach(function (ice) {
  const div = document.createElement("div");

  const button = document.createElement("button");
  button.textContent = "Køb";

  button.addEventListener("click", function () {
    if (isOpen) {
      // TOGGLE CLASS (UI STATE)
      div.classList.toggle("selected");

      const time = new Date().toLocaleTimeString();

      message.textContent = `Du har valgt ${ice.name} kl. ${time}`;
    } else {
      message.textContent = "Butikken er lukket!";
    }
  });

  div.innerHTML = `
    <img src="${ice.image}" alt="${ice.name}">
    <h3>${ice.name}</h3>
    <p>Pris: ${ice.price} kr</p>
`;
  div.appendChild(button);
  productContainer.appendChild(div);
});
