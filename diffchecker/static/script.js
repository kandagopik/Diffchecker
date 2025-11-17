document.getElementById("compareBtn").addEventListener("click", () => {
  const text1 = document.getElementById("text1").value.trim();
  const text2 = document.getElementById("text2").value.trim();
  const status = document.getElementById("status");
  const resultOriginal = document.getElementById("resultOriginal");
  const resultModified = document.getElementById("resultModified");
  const container = document.getElementById("resultContainer");

  if (!text1 || !text2) {
    status.textContent = "⚠️ Please enter both texts!";
    return;
  }

  status.textContent = "🧠 Analyzing differences...";
  setTimeout(() => {
    const diff1 = getDiffView(text1, text2, "original");
    const diff2 = getDiffView(text1, text2, "modified");
    resultOriginal.innerHTML = diff1;
    resultModified.innerHTML = diff2;
    container.classList.remove("hidden");
    status.textContent = "✅ Comparison complete!";
  }, 400);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  ["text1","text2","status"].forEach(id => document.getElementById(id).value = "");
  document.getElementById("status").textContent = "";
  document.getElementById("resultContainer").classList.add("hidden");
});

// Download PDF (High Quality)
document.getElementById("downloadBtn").addEventListener("click", () => {
  const element = document.getElementById("resultContainer");

  const opt = {
    margin:       0.5,
    filename:     'DiffAnalyzer_Result.pdf',
    image:        { type: 'jpeg', quality: 1 },
    html2canvas:  { scale: 3, useCORS: true, logging: false, letterRendering: true },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
});

function getDiffView(original, modified, mode) {
  const words1 = original.split(/\s+/);
  const words2 = modified.split(/\s+/);
  let result = "";
  let i = 0, j = 0;

  while (i < words1.length || j < words2.length) {
    if (words1[i] === words2[j]) {
      result += `<span class="same">${words1[i] || ""}</span> `;
      i++; j++;
    } else if (mode === "original" && words1[i] && !words2.includes(words1[i])) {
      result += `<span class="removed">${words1[i]}</span> `;
      i++;
    } else if (mode === "modified" && words2[j] && !words1.includes(words2[j])) {
      result += `<span class="added">${words2[j]}</span> `;
      j++;
    } else {
      result += `<span class="changed">${mode === "modified" ? words2[j] : words1[i]}</span> `;
      i++; j++;
    }
  }
  return result.trim();
}
