# LumenLink

**Creator payment links and digital storefronts, built around Stellar.**

LumenLink is an open-source project exploring a simple way for creators, freelancers, and community builders to share payment links, receive payments directly to their own Stellar wallets, and offer digital products from one dashboard.

> **Project stage: Early frontend prototype.** This repository currently provides the interface and project foundation. It is not a live payment product yet.

## Project status

The current application is a frontend prototype. The following capabilities are **not implemented yet**:

- Stellar wallet connection.
- Live payment creation or processing.
- Trusted on-chain payment verification.
- Creator storefront publishing.
- Payment-gated digital file delivery.

Any sample balances, transactions, charts, or payment links displayed by the interface are demo data. Do not use the current prototype to collect real payments or handle private customer files.

## Product direction

The project is being developed in stages:

1. **Wallet connection:** connect and disconnect a supported Stellar wallet, beginning on Testnet.
2. **Payment verification:** independently verify the destination, asset, exact amount, and unique payment reference before an order is marked paid.
3. **Creator storefront:** let creators publish and manage digital products.
4. **Protected downloads:** authorize file access only after the corresponding payment has been verified.

See the current work items:
- [Stellar Testnet wallet connection](https://github.com/Joyful-labs/lumenlink/issues/1)
- [Secure Testnet payment verification](https://github.com/Joyful-labs/lumenlink/issues/2)
- [Creator storefront and gated downloads](https://github.com/Joyful-labs/lumenlink/issues/3)

## Safety principles

Security is a core requirement for the project:

- LumenLink must never ask users to enter or share wallet secret keys or seed phrases.
- Payments are intended to go directly to the creator's wallet.
- A browser-side success message is not proof of payment.
- Orders must only be marked paid after trusted verification of the transaction.
- Verification must check the intended destination, asset, amount, and unique payment reference.
- Duplicate and replayed payment claims must be rejected safely.
- Mainnet support should only be considered after Testnet validation and appropriate security review.

## Technology

The current frontend uses:

- React
- TypeScript
- Vite
- CSS

Stellar wallet and payment integrations will be introduced in later development stages.

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install dependencies

Clone the repository and install its dependencies:

```bash
git clone https://github.com/Joyful-labs/lumenlink.git
cd lumenlink
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will print a local development URL in the terminal.

### Create a production build

```bash
npm run build
```

### Preview the production build locally

After building, run:

```bash
npm run preview
```

The available npm scripts are defined in [package.json](package.json).

## Repository layout

```text
lumenlink/
├── src/
│   ├── App.tsx       # Main application interface
│   ├── main.tsx      # Frontend entry point
│   └── styles.css    # Application styles
├── index.html
├── package.json
├── README.md
└── CONTRIBUTING.md
```

This describes the current frontend structure; future backend and Stellar integration code may introduce additional directories.

## Contributing

Contributions are welcome. Before starting:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Review the [open issues](https://github.com/Joyful-labs/lumenlink/issues) and avoid duplicating existing work.
3. For substantial changes, discuss the approach in the relevant issue first.
4. Keep pull requests focused and explain what changed and why.
5. Add or update tests when relevant. Include screenshots for visible UI changes where possible.
6. Run `npm run build` before submitting a pull request.

Never commit secret keys, seed phrases, access tokens, or real customer payment data. Do not describe demo data or draft links as real payments.

## Background

LumenLink is an independent implementation inspired by the earlier Stellar Community Fund concept **Rigel — “Monetize Links for Payments and Donations in Seconds.”** This repository does not reuse the original project's source code.

## License

LumenLink is released under the [MIT License](LICENSE). Contributions are welcome under the same terms.
