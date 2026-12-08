# LumenLink

**Simple payment links and digital storefronts for creators, powered by Stellar.**

LumenLink is an open-source project exploring how creators, freelancers, and community builders can share payment links, receive Stellar payments directly to their own wallets, and offer digital products from one simple dashboard.

## Project status

🚧 **Early development — interface and project foundation.**

The initial application is a frontend prototype. Wallet connection, live Stellar payments, payment verification, and gated downloads are not implemented yet. Any sample balances, transactions, or payment links shown in the interface are demo data.

## Planned features

- Creator dashboard for payment activity and performance.
- Create and manage shareable payment links.
- A simple storefront for digital products and gated downloads.
- Stellar wallet connection without collecting or storing secret keys.
- Testnet payment verification before marking an order as paid or unlocking content.
- Transaction history and creator-facing receipts.

## Safety principles

- LumenLink will never ask users to enter or share their wallet secret key.
- Payments should go directly to the creator's wallet.
- A payment must be verified on-chain before an order is marked paid or content is unlocked.
- Verification must check the intended destination, asset, amount, and payment reference, and prevent duplicate/replayed payment claims.
- Mainnet support should only follow careful testnet validation and security review.

## Technology

The initial web application is built with React, TypeScript, and Vite. Stellar wallet and payment integrations will be added in later development phases.

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Contributing

Contributions are welcome. The project is being developed in stages; please check the open issues before starting substantial work. Bug reports, design improvements, documentation, and tests are useful contributions.

## Background

LumenLink is a new implementation inspired by the earlier Stellar Community Fund concept **Rigel — “Monetize Links for Payments and Donations in Seconds.”** This repository is an independent project and does not reuse the original project's source code.

## License

This project is intended to be open source. LumenLink is released under the [MIT License](LICENSE). Contributions are welcome under the same terms.
