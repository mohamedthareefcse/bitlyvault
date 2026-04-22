# BitlyVault 🔐

**BitlyVault** is a prototype Zero-Knowledge Password Manager focused on client-side encryption, high security, and modern, dynamic user interface design. 

This project demonstrates a theoretical architecture for a fully decentralized, highly secure password management solution utilizing concepts like ZK-STARK proofs, AES-GCM encryption, and Shamir's Secret Sharing.

## ✨ Features

- **Zero-Knowledge Architecture:** Designed with the premise that secrets never leave the client device in plaintext.
- **Client-Side Encryption:** Conceptual AES-GCM encryption for all stored vault items.
- **Secure Password Generator:** Built-in cryptographic password generation with customizable length and complexity (Uppercase, Lowercase, Numbers, Symbols).
- **Threshold Recovery:** A UI flow representing Shamir's Secret Sharing (M-of-N quorum) to recover access without central points of failure.
- **Dynamic User Interface:** A highly responsive, glassmorphism-inspired dark mode UI with interactive canvas particle backgrounds and micro-animations.

## 🛠️ Tech Stack

This project is built purely with standard web technologies, ensuring maximum compatibility and zero dependencies:

- **HTML5:** Semantic structuring and modular component layout.
- **Vanilla CSS3:** Custom CSS variables, Flexbox/Grid layouts, and CSS keyframe animations (no external UI libraries like Tailwind or Bootstrap).
- **Vanilla JavaScript (ES6+):** Client-side state management, DOM manipulation, routing, and cryptographic generation via the Web Crypto API.

## 🚀 Getting Started

BitlyVault is a completely client-side application. You do not need Node.js, Python, or any backend server to run it.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mohamedthareefcse/bitlyvault.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd bitlyvault
   ```
3. **Open the application:**
   Simply open `index.html` in your favorite modern web browser (Chrome, Firefox, Safari, Edge).

## 🔮 Future Roadmap

While the UI and conceptual flows are fully developed, the following technical integrations are planned to make this a production-ready system:

- **Browser Storage Integration:** Implement `localStorage` or IndexedDB to persistently save vault data across browser sessions.
- **Web Crypto API Integration:** Replace mock encryption with actual AES-GCM encryption/decryption routines for payload data.
- **Decentralized Syncing:** Integrate IPFS nodes for distributed, encrypted vault syncing across devices.
- **Actual ZK-STARKs:** Implement a WASM-based prover/verifier to securely authenticate without sending passwords over the network.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mohamedthareefcse/bitlyvault/issues).

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
