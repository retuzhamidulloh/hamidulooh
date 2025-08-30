let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");
let yosh = prompt("Yoshingizni kiriting:");

let tanlov = prompt("Ismni qanday chiqaray?\n1 - Katta harflarda\n2 - Kichik harflarda");

let ismNatija = ism;
if (tanlov === "1") {
  ismNatija = ism.toUpperCase();
} else if (tanlov === "2") {
  ismNatija = ism.toLowerCase(); 
}

let natijaDiv = document.createElement("div");
natijaDiv.innerHTML = `
  <p><strong>Ism:</strong> ${ismNatija}</p>
  <p><strong>Familiya:</strong> ${familiya}</p>
  <p><strong>Yosh:</strong> ${yosh} yosh</p>
`;
document.body.appendChild(natijaDiv);
