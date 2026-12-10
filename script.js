const $ = (id) => document.getElementById(id);
let cipherBytes = null;
let cipherLength = 0;

function rotateLeft(value, bits) {
  return ((value << bits) | (value >>> (8 - bits))) & 255;
}
function rotateRight(value, bits) {
  return ((value >>> bits) | (value << (8 - bits))) & 255;
}
function getKey() {
  const key = Number($("key").value);
  if (!Number.isInteger(key) || key < 0 || key > 255) {
    throw new Error("Enter a whole-number key between 0 and 255.");
  }
  return key;
}
function bytesToHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, "0").toUpperCase()).join(" ");
}
function safeText(bytes) {
  return Array.from(bytes, b => (b >= 32 && b <= 126) ? String.fromCharCode(b) : ".").join("");
}
function showNotice(message, error = false) {
  $("notice").textContent = message;
  $("notice").style.color = error ? "#ff9b9b" : "#83d8c6";
}
function encrypt() {
  const input = $("message").value;
  if (!input.length) throw new Error("Enter a message before encrypting.");
  const key = getKey();
  const plain = new TextEncoder().encode(input);
  if (plain.length > 100) throw new Error("Message is too long. Use up to 100 UTF-8 bytes.");
  cipherBytes = plain.map(byte => rotateLeft(byte ^ key, 3));
  cipherLength = cipherBytes.length;
  $("output").textContent = bytesToHex(cipherBytes);
  showNotice(`Encrypted ${cipherLength} byte(s). Keep the same key for decryption.`);
  $("crackSection").hidden = true;
}
function decrypt() {
  if (!cipherBytes) throw new Error("No encrypted message stored. Encrypt a message first.");
  const key = getKey();
  const plain = cipherBytes.map(byte => rotateRight(byte, 3) ^ key);
  $("output").textContent = new TextDecoder().decode(plain);
  showNotice("Decryption complete. Use the same key that was used for encryption.");
  $("crackSection").hidden = true;
}
function showHex() {
  if (!cipherBytes) throw new Error("No encrypted message stored. Encrypt a message first.");
  $("output").textContent = bytesToHex(cipherBytes);
  showNotice("Showing stored encrypted bytes in hexadecimal.");
}
function scoreCandidate(bytes) {
  let score = 0;
  for (const byte of bytes) {
    if (byte === 32 || (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) score += 2;
    else if (byte >= 33 && byte <= 126) score += 1;
  }
  return score;
}
function crack() {
  if (!cipherBytes) throw new Error("No encrypted message stored. Encrypt a message first.");
  const guesses = [];
  for (let key = 0; key < 256; key++) {
    const decoded = cipherBytes.map(byte => rotateRight(byte, 3) ^ key);
    guesses.push({key, score: scoreCandidate(decoded), text: safeText(decoded)});
  }
  guesses.sort((a, b) => b.score - a.score || a.key - b.key);
  $("crackResults").innerHTML = guesses.slice(0, 3).map((g, i) =>
    `<tr><td>${i + 1}</td><td>${g.key}</td><td>${g.score}</td><td>${escapeHtml(g.text)}</td></tr>`
  ).join("");
  $("bestResult").textContent = `MOST LIKELY KEY: ${guesses[0].key}  ·  SCORE: ${guesses[0].score}`;
  $("crackSection").hidden = false;
  showNotice("Crack mode tested all 256 possible keys. Results are ranked guesses.");
}
function escapeHtml(text) {
  return text.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function run(action) {
  try { action(); }
  catch (error) { showNotice(error.message, true); }
}
$("message").addEventListener("input", () => $("charCount").textContent = `${$("message").value.length} / 100`);
$("encryptBtn").addEventListener("click", () => run(encrypt));
$("decryptBtn").addEventListener("click", () => run(decrypt));
$("hexBtn").addEventListener("click", () => run(showHex));
$("crackBtn").addEventListener("click", () => run(crack));
$("copyBtn").addEventListener("click", async () => {
  const value = $("output").textContent;
  if (!value || value.startsWith("Your encrypted")) return showNotice("There is no output to copy.", true);
  try { await navigator.clipboard.writeText(value); showNotice("Output copied to clipboard."); }
  catch { showNotice("Clipboard access was blocked by your browser.", true); }
});