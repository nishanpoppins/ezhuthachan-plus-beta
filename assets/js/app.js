"use strict";

const $ = (id) => document.getElementById(id);
const input = $("input");
let currentIssues = [];

const SAMPLES = [
  "ഞാൻ ഇന്നലെ സ്ക്കൂൾ പോയി . അദ്ധ്യാപകൻ ഒരു പ്രശനം പറഞ്ഞു.. " +
    "പക്ഷെ എനിക്ക് അത് മനസ്സിലായില്ല .അവന്‍ വീട്ടില് പോയി. നീ എവിടെ പോകുന്ന്.",
  "njan innale veettil poyi. enikku orupadu santhosham undu. nee evide aanu.",
  "i is going to school tommorow. he go to office. they was happy. i dont know grammer."
];
let sampleIndex = 0;

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function updateStats() {
  const s = MalayalamChecker.stats(input.value);
  $("wordCount").textContent = s.words;
  $("charCount").textContent = s.characters;
  $("sentenceCount").textContent = s.sentences;
  $("readingTime").textContent = `${s.readingMinutes} min read`;
  localStorage.setItem("malayalam-checker-draft", input.value);
}

function render() {
  const text = input.value;
  currentIssues = MalayalamChecker.check(text);
  const results = $("results");
  const badge = $("issueBadge");
  const fixable = currentIssues.filter((i) => i.suggestion !== i.original);

  $("score").textContent = text.trim()
    ? `${MalayalamChecker.score(text, currentIssues)}/100` : "—";
  badge.hidden = currentIssues.length === 0;
  badge.textContent = currentIssues.length;
  $("applyAllBtn").disabled = fixable.length === 0;
  $("corrected").textContent = text.trim()
    ? MalayalamChecker.correct(text, currentIssues) : "—";

  if (!text.trim()) {
    results.innerHTML = `<div class="empty"><div class="empty-icon">✍️</div>
      <h3>Nothing checked yet</h3><p>Add some Malayalam text to begin.</p></div>`;
    return;
  }
  if (currentIssues.length === 0) {
    results.innerHTML = `<div class="perfect"><h3>🎉 കൊള്ളാം!</h3>
      <p>No issues found. Your Malayalam looks good.</p></div>`;
    return;
  }

  results.innerHTML = currentIssues.map((item, index) => `
    <div class="issue ${item.type}">
      <div class="issue-top">
        <span class="issue-type">${item.type}</span>
        ${item.suggestion !== item.original
          ? `<button class="btn ghost apply" data-apply="${index}" type="button">Apply fix</button>` : ""}
      </div>
      <p>${escapeHtml(item.message)}</p>
      ${item.suggestion !== item.original
        ? `<div class="fix"><del>${escapeHtml(item.original.trim() || "␣")}</del>
             → <ins>${escapeHtml(item.suggestion.trim() || "␣")}</ins></div>` : ""}
    </div>`).join("");

  results.querySelectorAll("[data-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = currentIssues[Number(button.dataset.apply)];
      input.value = input.value.slice(0, item.start) + item.suggestion +
                    input.value.slice(item.end);
      updateStats();
      render();
      toast("Fix applied ✓");
    });
  });
}

$("checkBtn").addEventListener("click", () => {
  render();
  toast(currentIssues.length
    ? `${currentIssues.length} suggestion(s) found`
    : "No issues found 🎉");
});
$("sampleBtn").addEventListener("click", () => {
  input.value = SAMPLES[sampleIndex++ % SAMPLES.length]; updateStats(); render();
});
$("clearBtn").addEventListener("click", () => {
  input.value = ""; updateStats(); render(); input.focus();
});
$("applyAllBtn").addEventListener("click", () => {
  input.value = MalayalamChecker.correct(input.value, currentIssues);
  updateStats(); render(); toast("All fixes applied ✓");
});
$("copyBtn").addEventListener("click", async () => {
  const text = $("corrected").textContent;
  if (!text || text === "—") return toast("Nothing to copy yet");
  await navigator.clipboard.writeText(text);
  toast("Corrected text copied ✓");
});
$("downloadBtn").addEventListener("click", () => {
  const text = $("corrected").textContent;
  if (!text || text === "—") return toast("Nothing to download yet");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"),
    { href: url, download: "corrected-malayalam.txt" });
  a.click();
  URL.revokeObjectURL(url);
});
$("themeBtn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  $("themeBtn").textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("malayalam-checker-theme", dark ? "dark" : "light");
});

input.addEventListener("input", () => { updateStats(); render(); });

// Restore draft + theme, then do a first render (live checking).
input.value = localStorage.getItem("malayalam-checker-draft") || "";
if (localStorage.getItem("malayalam-checker-theme") === "dark") {
  document.body.classList.add("dark");
  $("themeBtn").textContent = "☀️";
}
updateStats();
render();
