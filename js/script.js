const calculateBtn = document.getElementById("calculateBtn");
const totalCostEl = document.getElementById("totalCost");

function calculateTotal() {
    const aws = Number(document.getElementById("aws").value) || 0;
    const azure = Number(document.getElementById("azure").value) || 0;
    const gcp = Number(document.getElementById("gcp").value) || 0;
    const other = Number(document.getElementById("other").value) || 0;

    const total = aws + azure + gcp + other;

    totalCostEl.textContent = `€${total}`;

    saveData({ aws, azure, gcp, other, total });
}

function saveData(data) {
    localStorage.setItem("cloudCosts", JSON.stringify(data));
}

function loadData() {
    const savedData = JSON.parse(localStorage.getItem("cloudCosts"));

    if (savedData) {
        document.getElementById("aws").value = savedData.aws;
        document.getElementById("azure").value = savedData.azure;
        document.getElementById("gcp").value = savedData.gcp;
        document.getElementById("other").value = savedData.other;
        totalCostEl.textContent = `€${savedData.total}`;
    }
}

calculateBtn.addEventListener("click", calculateTotal);
loadData();
