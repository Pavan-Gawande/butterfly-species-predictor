let isResultMode = false;
const uploadBox = document.getElementById("uploadBox");
const container = document.getElementsByClassName("container")[0];
container.classList.add("w42");
const fileInput = document.getElementById("fileInput");

uploadBox.addEventListener("click", () => {
  if (isResultMode) return;
  fileInput.click();
});

uploadBox.addEventListener("dragover", (e) => {
  if (isResultMode) return;
  e.preventDefault();
  uploadBox.style.borderColor = "#60a5fa";
});

uploadBox.addEventListener("dragleave", () => {
  if (isResultMode) return;
  uploadBox.style.borderColor = "#374151";
});

uploadBox.addEventListener("drop", (e) => {
  if (isResultMode) return;
  e.preventDefault();
  fileInput.files = e.dataTransfer.files;
  showPreview(fileInput.files[0]);
  uploadBox.style.borderColor = "#374151";
  alert("Selected: " + fileInput.files[0].name);
});

const previewImage = document.getElementById("previewImage");
const uploadContent = document.getElementById("uploadContent");
const uploadText = document.getElementById("uploadText");

function resetUI() {
  uploadContent.style.display = "flex";
  previewImage.style.display = "none";
  previewImage.src = "";
  fileInput.value = "";

  predictBtn.innerText = "Predict Species";
  isResultMode = false;

  document.getElementById("resultBox").classList.remove("show");

  container.classList.remove("w95");
  container.classList.add("w42");
}


const predictBtn = document.getElementById("predictBtn");
const resultBox = document.getElementById("resultBox");
const species0 = document.getElementById("species0");
const speciesRows = document.querySelectorAll(".species-list > div");




predictBtn.addEventListener("click", () => {
  if (!fileInput.files.length) {
    alert("Please upload an image first");
    return;
  }

  if (!isResultMode) {
    uploadContent.style.display = "none";
    previewImage.style.display = "block";
    previewImage.src = URL.createObjectURL(fileInput.files[0]);
    predictBtn.innerText = "Predict Another";
    isResultMode = true;

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    container.classList.remove("w42");
    container.classList.add("w95");
    resultBox.classList.add("show");

    const speciesDict = {
      0: "Blue_Tiger",
      1: "Common_Grass_Yellow",
      2: "Common_Jezebel",
      3: "Common_Rose",
      4: "Indian_Red_Pierrot",
      5: "Plain_Tiger"
    };


    fetch("/predict", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        species0.innerText = `${speciesDict[data.predictions[0].class_index]}(${(data.predictions[0].confidence * 100).toFixed(2)}%)`;


        speciesRows.forEach((row, i) => {
          const nameEl = row.querySelector(".name");
          const percentEl = row.querySelector(".percentage");

          nameEl.innerText = speciesDict[data.predictions[i + 1].class_index];
          percentEl.innerText = `${(data.predictions[i + 1].confidence * 100).toFixed(2)}%`;
        });

      })
      .catch(() => {
        species0.innerText = "Prediction failed";
      });

  } else {
    resetUI();
  }
});
