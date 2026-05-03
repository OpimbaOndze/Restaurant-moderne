// Dictionnaire des images de plats congolais avec images réelles
const dishImages = {
  "Beignets de malanga": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTylaFTSX-s_v4efZcFTIRZ4yrfUJq0e_avxA&s=1000",
  "Accras de morue": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Salade de tomates congolaise": "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Poulet à la Moambé": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtv2oVXxoqQotRbYG-3QXFZfls8bi5qO_lFwgAWEVD5ZIoF5iomHZyWqTP41DuSv9Kf1-l9LfZ3dkvoNpNOFM4m5SVah6vCmo6AF_m2NI6zw&s=1000",
  "Poisson à la sauce d'arachide": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMcJO_-kDJ8WvmqpSdiS_7V_ciHbR-2qBLrw&s=1000",
  "Ndolé au viande": "https://images.pexels.com/photos/803963/pexels-photo-803963.jpeg?auto=compress&cs=tinysrgb&w=300",
  "Saka saka au poisson": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVnPaU2xAbWkbtLxAHxlh3vv0iBsRvh0ZWbg&s=1000",
  "Banane plantain sucrée": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBR58_finXYSE-iytQUIFG4LoXN2UJ-Mr_qA&s=1000",
  "Gâteau aux arachides": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGN-zI_wlwl7mIPLWxaFxl8ebE54Bis4ErGQ&s=1000",
  "Mandarine du Congo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU03G1mP5z2Y7JFPKKR61ICV36xhspTv41Xw&s=1000",
  "Bissap congolais": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSahhxXVW5OKw7sA8Bjaucs85DbjR2HKqqQcQ&s=1000",
  "Jus de fruits frais": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwqOzNvR4l8j0nFq87lnW_FWr399lgYyKR-A&s=1000",
  "Café congolais": "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=300"
};

const menu = [
  {
    category: "Entrées",
    items: [
      { name: "Beignets de malanga", description: "Beignets dorés de malanga, croustillants à l'extérieur", price: "2 500 CFA" },
      { name: "Accras de morue", description: "Boulettes de morue frite, épicées et savoreuses", price: "3 000 CFA" },
      { name: "Salade de tomates congolaise", description: "Tomates, oignons et piments du terroir", price: "2 200 CFA" }
    ]
  },
  {
    category: "Plats principaux",
    items: [
      { name: "Poulet à la Moambé", description: "Poulet en sauce d'arachide riche et onctueuse", price: "8 500 CFA" },
      { name: "Poisson à la sauce d'arachide", description: "Poisson frais du Congo avec légumes locaux", price: "9 200 CFA" },
      { name: "Ndolé au viande", description: "Ndolé traditionnel avec viande et noix d'arachide", price: "8 000 CFA" },
      { name: "Saka saka au poisson", description: "Feuilles de manioc pilées avec poisson fumé", price: "7 500 CFA" }
    ]
  },
  {
    category: "Desserts",
    items: [
      { name: "Banane plantain sucrée", description: "Banane plantain caramélisée, douce et dorée", price: "2 500 CFA" },
      { name: "Gâteau aux arachides", description: "Gâteau moelleux aux arachides du Congo", price: "3 000 CFA" },
      { name: "Mandarine du Congo", description: "Fruit frais de saison ou compote maison", price: "2 000 CFA" }
    ]
  },
  {
    category: "Boissons",
    items: [
      { name: "Bissap congolais", description: "Boisson rouge rafraîchissante traditionnelle", price: "1 500 CFA" },
      { name: "Jus de fruits frais", description: "Jus de mangue, papaye ou banane pressé", price: "2 000 CFA" },
      { name: "Café congolais", description: "Café noir fort et savoureux du Congo", price: "1 200 CFA" }
    ]
  }
];

const menuCards = document.getElementById("menuCards");

menu.forEach(section => {
  const categoryCard = document.createElement("article");
  categoryCard.className = "menu-category";

  const heading = document.createElement("h3");
  heading.textContent = section.category;
  categoryCard.appendChild(heading);

  section.items.forEach(item => {
    const itemRow = document.createElement("div");
    itemRow.className = "menu-item";

    const itemImage = document.createElement("img");
    itemImage.src = dishImages[item.name] || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23E0E0E0'/%3E%3Ctext x='100' y='100' font-size='20' fill='%23999' text-anchor='middle' dominant-baseline='middle'%3EImage%3C/text%3E%3C/svg%3E";
    itemImage.alt = item.name;
    itemImage.className = "menu-image";

    const itemInfo = document.createElement("div");
    const itemName = document.createElement("h4");
    itemName.textContent = item.name;
    const itemDesc = document.createElement("p");
    itemDesc.textContent = item.description;

    itemInfo.appendChild(itemName);
    itemInfo.appendChild(itemDesc);

    const itemPrice = document.createElement("span");
    itemPrice.textContent = item.price;

    itemRow.appendChild(itemImage);
    itemRow.appendChild(itemInfo);
    itemRow.appendChild(itemPrice);
    categoryCard.appendChild(itemRow);
  });

  menuCards.appendChild(categoryCard);
});

// Génération du formulaire de commande
const dishesList = document.getElementById("dishesList");
const orderForm = document.getElementById("orderForm");
const orderSummary = document.getElementById("orderSummary");
const totalPriceSpan = document.getElementById("totalPrice");

menu.forEach(section => {
  section.items.forEach((item, index) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = item.name;
    checkbox.dataset.price = item.price.replace(/[^\d]/g, "");
    
    checkbox.addEventListener("change", updateOrderSummary);
    
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(item.name));
    dishesList.appendChild(label);
  });
});

function updateOrderSummary() {
  const checkboxes = document.querySelectorAll("#dishesList input[type='checkbox']:checked");
  orderSummary.innerHTML = "";
  let total = 0;

  checkboxes.forEach(checkbox => {
    const itemName = checkbox.value;
    const itemPrice = parseInt(checkbox.dataset.price);
    total += itemPrice;

    const div = document.createElement("div");
    div.className = "order-item";
    div.innerHTML = `<span>${itemName}</span><span>${itemPrice.toLocaleString()} CFA</span>`;
    orderSummary.appendChild(div);
  });

  totalPriceSpan.textContent = total.toLocaleString() + " CFA";
}

orderForm.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;
  const notes = document.getElementById("notes").value;
  const checkboxes = document.querySelectorAll("#dishesList input[type='checkbox']:checked");
  
  if (checkboxes.length === 0) {
    alert("Veuillez sélectionner au moins un plat !");
    return;
  }

  let orderedItems = [];
  let total = 0;
  checkboxes.forEach(checkbox => {
    orderedItems.push(checkbox.value);
    total += parseInt(checkbox.dataset.price);
  });

  const orderMessage = `
Nouvelle commande reçue !
---
Nom: ${name}
Téléphone: ${phone}
Email: ${email || "Non fourni"}
Adresse: ${address}

Plats commandés:
${orderedItems.map(item => "- " + item).join("\n")}

Total: ${total.toLocaleString()} CFA

Notes: ${notes || "Aucune"}
---
  `;

  console.log(orderMessage);
  alert("Merci " + name + " !\nVotre commande a été enregistrée.\nMontant total: " + total.toLocaleString() + " CFA\nNous vous appellerons sous peu pour confirmer.");
  orderForm.reset();
  orderSummary.innerHTML = "";
  totalPriceSpan.textContent = "0 CFA";
});
