
const folderInput = document.getElementById("folderInput");
const selectButton = document.getElementById("selectButton");
const scanButton = document.getElementById("scanButton");

const progressBar = document.getElementById("progressBar");
const statusText = document.getElementById("status");

const totalText = document.getElementById("total");
const acceptedText = document.getElementById("accepted");
const ignoredText = document.getElementById("ignored");

const preview = document.getElementById("preview");
const report = document.getElementById("report");

const allowedTypes = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml"
];

let selectedFiles = [];

selectButton.addEventListener("click", () => {
  folderInput.click();
});

folderInput.addEventListener("change", () => {
  selectedFiles = Array.from(folderInput.files);

  scanButton.disabled = selectedFiles.length === 0;

  statusText.textContent =
    `${selectedFiles.length} archivos seleccionados`;

  totalText.textContent = selectedFiles.length;
});

scanButton.addEventListener("click", async () => {
  scanButton.disabled = true;
  preview.innerHTML = "";
  report.innerHTML = "";

  let accepted = 0;
  let ignored = 0;

  progressBar.style.width = "0%";
  statusText.textContent = "Analizando recursos...";

  for (let i = 0; i < selectedFiles.length; i++) {
    const file = selectedFiles[i];

    if (allowedTypes.includes(file.type)) {
      accepted++;

      // SVG se excluye de la vista previa en esta versión
      // para evitar interpretar contenido SVG no confiable.
      if (file.type !== "image/svg+xml") {
        const imageURL = URL.createObjectURL(file);

        const container = document.createElement("div");
        container.className = "item";

        const image = document.createElement("img");
        image.src = imageURL;
        image.alt = "Recurso visual";

        const name = document.createElement("p");
        name.textContent = file.name;

        container.append(image, name);
        preview.appendChild(container);
      }

    } else {
      ignored++;
    }

    const progress = ((i + 1) / selectedFiles.length) * 100;
    progressBar.style.width = `${progress}%`;

    totalText.textContent = i + 1;
    acceptedText.textContent = accepted;
    ignoredText.textContent = ignored;

    // Permite actualizar la interfaz.
    await new Promise(resolve => setTimeout(resolve, 0));
  }

  statusText.textContent = "Escaneo completado.";

  report.textContent =
    `Escaneo terminado. ${accepted} recursos visuales aceptados y ${ignored} archivos excluidos.`;

  scanButton.disabled = false;
});
