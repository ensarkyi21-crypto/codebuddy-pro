
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const axios = require('axios');
let keytar;
try { keytar = require('keytar'); } catch(e) { console.warn('keytar not available'); }
const { execFile } = require('child_process');

const SERVICE = "CodeBuddyComplete";
const ACCOUNT = "openai_api_key";

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 780,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.handle("save-api-key", async (_, key) => {
  if (!keytar) return false;
  await keytar.setPassword(SERVICE, ACCOUNT, key);
  return true;
});

ipcMain.handle("load-api-key", async () => {
  if (!keytar) return null;
  const key = await keytar.getPassword(SERVICE, ACCOUNT);
  return key;
});

ipcMain.handle("generate-code", async (_, { apiKey, prompt, language, template, mode }) => {
  if (mode === "local") {
    // local LLM: look for ./local-llm executable or script
    try {
      return await new Promise((resolve) => {
        execFile(path.join(__dirname, "local-llm"), ["--prompt", prompt], (err, stdout, stderr) => {
          if (err) resolve({ ok: false, error: stderr || err.message });
          else resolve({ ok: true, code: stdout });
        });
      });
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  const systemPrompt = `You are an expert ${language} developer. Use template: ${template || "none"}`;
  try {
    const resp = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt }
        ],
        max_tokens: 2000,
        temperature: 0.2
      },
      {
        headers: {
          "Authorization": "Bearer " + apiKey,
          "Content-Type": "application/json"
        }
      }
    );
    const text = resp.data.choices?.[0]?.message?.content || "";
    return { ok: true, code: text };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});
