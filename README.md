# Secret Message Encoder — Web Edition

A responsive browser-based companion to a MASM Assembly Language project. It demonstrates byte-wise XOR encryption, 3-bit rotation, hexadecimal output, decryption, and a simple key-guessing mode.

## Features
- Encrypt text using `(byte XOR key) ROL 3`
- Decrypt using `(byte ROR 3) XOR key`
- Display encrypted bytes as hexadecimal
- Crack mode tests all 256 possible byte keys and ranks the top three candidates
- Copy output to clipboard
- Responsive dark interface
- Runs locally in the browser; no server or account required

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter a message and a key from 0 to 255.
4. Select Encrypt, Decrypt, Show Hex, or Crack Mode.

## GitHub Pages
1. Upload all project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then Save.
5. Wait for GitHub Pages to publish the website.

## Important note
This is an educational demonstration of a simple XOR-and-rotation cipher. It is not modern cryptography and must not be used to protect sensitive information. Crack Mode uses a basic character scoring heuristic, so its highest-scoring result is not guaranteed to be the correct plaintext.

## Project files
- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `script.js` — encryption, decryption, hex display, and crack-mode logic
