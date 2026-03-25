# 🎬 Discord GIF Transfer

> Export and import your favorite GIFs between Discord accounts with one click.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Brave%20%7C%20Edge-brightgreen)
![Manifest](https://img.shields.io/badge/manifest-v3-orange)

## ✨ Features

- **Export** your favorite GIFs from any Discord account as a JSON file
- **Import** saved GIFs into a different Discord account
- Works on **Brave**, **Chrome**, and **Edge** browsers
- Uses Discord's REST API directly — no dependency on internal module structure
- Clean, dark-themed popup UI that matches Discord's aesthetic
- Manifest V3 compliant

## 🚀 Installation

### From Source (Developer Mode)

1. **Clone** this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/discord-gif-transfer.git
   ```

2. Open your browser's extension page:
   - **Chrome/Brave:** `chrome://extensions`
   - **Edge:** `edge://extensions`

3. Enable **Developer Mode** (toggle in the top right corner)

4. Click **Load unpacked** and select the cloned folder

5. The extension icon will appear in your toolbar

## 📖 Usage

### Exporting GIFs

1. Navigate to [discord.com](https://discord.com) and log in
2. Click the **Discord GIF Transfer** extension icon
3. Click **JSON Export** button
4. A `.json` file will be downloaded with your favorite GIF data

### Importing GIFs

1. Log into the **target** Discord account on [discord.com](https://discord.com)
2. Click the **Discord GIF Transfer** extension icon
3. Click **Select JSON File** and choose your exported file
4. Click **Start Import**
5. Your favorite GIFs will be transferred to the new account

## 🏗️ Project Structure

```
discord-gif-transfer/
├── manifest.json    # Extension manifest (MV3)
├── popup.html       # Extension popup UI
├── popup.css        # Popup styling
├── popup.js         # Popup logic
├── content.js       # Content script (message bridge)
├── inject.js        # Page context script (API interaction)
└── icons/           # Extension icons
```

## ⚙️ How It Works

1. **Content Script** (`content.js`) is injected into Discord pages and acts as a message bridge
2. **Injected Script** (`inject.js`) runs in the page context, finds the Discord auth token, and communicates with Discord's REST API
3. **Popup** (`popup.js`) provides the user interface for export/import actions
4. GIF data is fetched from Discord's `settings-proto` API endpoint

## ⚠️ Disclaimer

- This extension is for **personal use only**
- Use at your own risk — automating Discord may violate their [Terms of Service](https://discord.com/terms)
- The extension accesses your Discord auth token **locally** and never sends it to any third-party server
- This is an open-source project and is **not affiliated with Discord**

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">Made with ❤️ for the Discord community</p>
