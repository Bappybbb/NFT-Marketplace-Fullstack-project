<<<<<<< HEAD
 NFT maketplace NOTE:
 =======================
 try running some of the following tasks:

 ````shell
  npx hardhat help
  npx hardhat test
  REPORT_GAS =true npx hardhat test
    
   //project dakanor somay terminal a open korbo-->
------------------------------------------------ 
Run these commands in separate terminals:

1. Start the local blockchain: `npx hardhat node`
2. Deploy the marketplace: `npx hardhat run scripts/deploy.js --network localhost`
3. Start the frontend: `npm run dev`

MetaMask should use the local Hardhat network (RPC URL `http://127.0.0.1:8545`,
chain ID `31337`, currency `ETH`). The app can add and switch to this network
when creating an NFT.

After deployment, copy the address printed by the deploy command into
`Context/constants.js`. Restarting the Hardhat node resets its chain state, so
deploy again and update the address after each reset.

Pinata uploads
--------------
Create a Pinata JWT with permission to pin files (`pinFileToIPFS`) and JSON
(`pinJSONToIPFS`), then copy `.env.example` to `.env.local` and set `PINATA_JWT`.
Do not use a `NEXT_PUBLIC_` prefix: the JWT must remain server-side. Restart the
dev server after changing environment values.

The app sends both NFT images and metadata through `/api/pinata/upload`; the
Pinata gateway is configured for Next.js image previews. Never commit `.env.local`.
=======
# Full-Stack NFT Marketplace

This repository contains the NFT marketplace frontend and its Hardhat smart-contract project.

## Project folders

- `nft-frontend/` — Next.js frontend.
- `nftMarketplace-starter-file-main/` — Hardhat project, Solidity contracts, and its accompanying app files.

Install dependencies from the folder you intend to work in:

```bash
cd nft-frontend
npm install
```

```bash
cd nftMarketplace-starter-file-main
npm install
```
>>>>>>> de28786a3abd4416629ec88bb59906a8ff77e7ee
