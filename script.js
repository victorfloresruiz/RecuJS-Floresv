const arrayExp = [
  { titulo: "FRONT-END DEVELOPER - DROPBOX", descripcion: "Describe your responsibilities." },
  { titulo: "VISUAL DESIGNER - OUTBOUNDENGINE", descripcion: "Describe your responsibilities." },
  { titulo: "LEAD DESIGNER - SCRYPT, INC", descripcion: "Describe your responsibilities." },
  { titulo: "UI DESIGNER - PINGER INC.", descripcion: "Describe your responsibilities." },
];

const contenedor = document.getElementById("experiencia");

for (let i = 0; i < arrayExp.length; i++){
  contenedor.innerHTML += `
    <div>
      <h2>${arrayExp[i].titulo}</h2>
      <p>${arrayExp[i].descripcion}</p>
    </div>
  `;
}