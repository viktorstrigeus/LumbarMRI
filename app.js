const datasets = [
  {
    name: "VerSe Lumbar Subset",
    modality: "Mixed",
    subjects: 355,
    license: "CC-BY",
    description: "Spine segmentation benchmark data with lumbar vertebrae labels.",
    tags: ["segmentation", "vertebra", "3D"],
    sampleImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=60",
    datasetUrl: "https://verse2020.grand-challenge.org/",
  },
  {
    name: "SpineSagT2 Collection",
    modality: "T2",
    subjects: 1200,
    license: "Open",
    description: "Large sagittal T2 lumbar MRI studies with degeneration labels.",
    tags: ["classification", "degeneration", "sagittal"],
    sampleImage:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=60",
    datasetUrl: "https://www.kaggle.com/datasets",
  },
  {
    name: "LUMEN-Stir",
    modality: "STIR",
    subjects: 430,
    license: "CC-BY-NC",
    description: "STIR lumbar exams used for edema and inflammation detection.",
    tags: ["detection", "edema", "multicenter"],
    sampleImage:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=60",
    datasetUrl: "https://physionet.org/",
  },
  {
    name: "DiscHealth-T1",
    modality: "T1",
    subjects: 280,
    license: "Restricted",
    description: "Curated T1 lumbar scans for disc grading and research cohorts.",
    tags: ["grading", "disc", "research"],
    sampleImage:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=60",
    datasetUrl: "https://openneuro.org/",
  },
];

const searchInput = document.querySelector("#searchInput");
const modalitySelect = document.querySelector("#modalitySelect");
const licenseSelect = document.querySelector("#licenseSelect");
const minSubjects = document.querySelector("#minSubjects");
const minSubjectsValue = document.querySelector("#minSubjectsValue");
const datasetGrid = document.querySelector("#datasetGrid");
const template = document.querySelector("#datasetCardTemplate");
const resultCount = document.querySelector("#resultCount");
const viewerModal = document.querySelector("#viewerModal");
const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const modalMeta = document.querySelector("#modalMeta");
const closeModal = document.querySelector("#closeModal");

function datasetMatchesFilters(dataset) {
  const q = searchInput.value.trim().toLowerCase();
  const byQuery =
    !q ||
    dataset.name.toLowerCase().includes(q) ||
    dataset.tags.some((tag) => tag.toLowerCase().includes(q)) ||
    dataset.description.toLowerCase().includes(q);

  const byModality = modalitySelect.value === "all" || dataset.modality === modalitySelect.value;
  const byLicense = licenseSelect.value === "all" || dataset.license === licenseSelect.value;
  const bySubjects = dataset.subjects >= Number(minSubjects.value);

  return byQuery && byModality && byLicense && bySubjects;
}

function renderDatasets() {
  const filtered = datasets.filter(datasetMatchesFilters);
  datasetGrid.innerHTML = "";

  for (const dataset of filtered) {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector(".card");
    const image = fragment.querySelector(".card__image");
    const title = fragment.querySelector(".card__title");
    const description = fragment.querySelector(".card__description");
    const metaList = fragment.querySelector(".meta-list");
    const tags = fragment.querySelector(".tags");
    const link = fragment.querySelector(".btn--ghost");
    const previewBtn = fragment.querySelector(".btn--primary");

    image.src = dataset.sampleImage;
    image.alt = `${dataset.name} sample image`;
    title.textContent = dataset.name;
    description.textContent = dataset.description;

    metaList.innerHTML = `
      <li><strong>Modality:</strong> ${dataset.modality}</li>
      <li><strong>Subjects:</strong> ${dataset.subjects}</li>
      <li><strong>License:</strong> ${dataset.license}</li>
    `;

    tags.innerHTML = dataset.tags.map((tag) => `<span>${tag}</span>`).join("");
    link.href = dataset.datasetUrl;

    previewBtn.addEventListener("click", () => {
      modalImage.src = dataset.sampleImage;
      modalTitle.textContent = dataset.name;
      modalMeta.textContent = `${dataset.modality} • ${dataset.subjects} subjects • ${dataset.license}`;
      viewerModal.showModal();
    });

    datasetGrid.append(card);
  }

  resultCount.textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
}

for (const el of [searchInput, modalitySelect, licenseSelect, minSubjects]) {
  el.addEventListener("input", renderDatasets);
}

minSubjects.addEventListener("input", () => {
  minSubjectsValue.value = minSubjects.value;
});

closeModal.addEventListener("click", () => viewerModal.close());
viewerModal.addEventListener("click", (event) => {
  if (event.target === viewerModal) viewerModal.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && viewerModal.open) viewerModal.close();
});

renderDatasets();
