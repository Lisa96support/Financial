async function analyzeFinances() {

  const financialData =
    document.getElementById("financialData").value;

  const responseDiv =
    document.getElementById("response");

  responseDiv.innerHTML = "Analizando...";

  const response = await fetch("/api/advisor", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ financialData })
  });

  const data = await response.json();

  responseDiv.innerHTML =
    data.result || "Error";
}