
const apikeyInput = document.getElementById("apikey");
const saveKeyBtn = document.getElementById("saveKey");
const lang = document.getElementById("language");
const mode = document.getElementById("mode");
const template = document.getElementById("template");
const promptEl = document.getElementById("prompt");
const output = document.getElementById("output");
const genBtn = document.getElementById("generate");
const clearBtn = document.getElementById("clear");
const saveFileBtn = document.getElementById("saveFile");

window.api.loadApiKey().then(k => { if (k) apikeyInput.value = k });

saveKeyBtn.onclick = async () => {
  const ok = await window.api.saveApiKey(apikeyInput.value);
  if (ok) alert("API anahtarı güvenli şekilde saklandı.");
  else alert("keytar yüklenmemiş veya desteklenmiyor; anahtar saklanamadı.");
};

genBtn.onclick = async () => {
  output.value = "Üretiliyor...";
  const res = await window.api.generateCode({
    apiKey: apikeyInput.value,
    prompt: promptEl.value,
    language: lang.value,
    template: template.value,
    mode: mode.value
  });
  output.value = res.ok ? res.code : ("Hata: " + res.error);
};

clearBtn.onclick = () => { promptEl.value = ""; output.value = ""; };
saveFileBtn.onclick = () => {
  const blob = new Blob([output.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "generated_code.txt"; a.click();
  URL.revokeObjectURL(url);
};
