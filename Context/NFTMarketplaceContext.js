import React, { useCallback, useState, useEffect } from "react";
import { ethers } from "ethers";
import axios from "axios";

// INTERNAL IMPORT
import { NFTMarketplaceAddress, NFTMarketplaceABI } from "./constants";

const LOCAL_CHAIN_ID = 31337;
const LOCAL_CHAIN_HEX = ethers.utils.hexValue(LOCAL_CHAIN_ID);

const uploadToPinata = async (body, contentType) => {
  const headers = contentType ? { "Content-Type": contentType } : undefined;
  const response = await fetch("/api/pinata/upload", {
    method: "POST",
    headers,
    body,
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("Pinata upload returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(result.error || "Pinata upload failed.");
  }

  if (!result.url) {
    throw new Error("Pinata upload did not return a file URL.");
  }

  return result.url;
};

// FETCHING SMART CONTRACT
const fetchContract = (signerOrProvider) =>
  new ethers.Contract(
    NFTMarketplaceAddress,
    NFTMarketplaceABI,
    signerOrProvider,
  );

const switchToLocalHardhatNetwork = async () => {
  const switchNetwork = () =>
    window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: LOCAL_CHAIN_HEX }],
    });

  try {
    await switchNetwork();
  } catch (error) {
    if (!error || error.code !== 4902) {
      throw error;
    }

    await window.ethereum.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId: LOCAL_CHAIN_HEX,
          chainName: "Hardhat Local",
          nativeCurrency: {
            name: "Ether",
            symbol: "ETH",
            decimals: 18,
          },
          rpcUrls: ["http://127.0.0.1:8545"],
        },
      ],
    });
    await switchNetwork();
  }
};

// CONNECT WITH SMART CONTRACT
const connectingWithSmartContract = async () => {
  if (!window.ethereum) {
    throw new Error("Connect MetaMask before creating an NFT.");
  }

  await switchToLocalHardhatNetwork();

  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const network = await provider.getNetwork();
  if (network.chainId !== LOCAL_CHAIN_ID) {
    throw new Error(
      `Switch MetaMask to the Hardhat Local network (chain ID ${LOCAL_CHAIN_ID}) to create an NFT.`,
    );
  }

  const code = await provider.getCode(NFTMarketplaceAddress);

  if (code === "0x") {
    throw new Error(
      `No marketplace contract is deployed at ${NFTMarketplaceAddress} on Hardhat Local (chain ID ${LOCAL_CHAIN_ID}). Start the Hardhat node, deploy NFTMarketplace, and set its printed address in Context/constants.js.`,
    );
  }

  return fetchContract(provider.getSigner());
};

export const NFTMarketplaceContext = React.createContext();

export const NFTMarketplaceProvider = ({ children }) => {
  const titleData = "Discover, collect, and sell NFTs 🦊";
  const [currentAccount, setCurrentAccount] = useState("");

  // ----- Check if wallet is connected
  const checkIFWalletConnected = async () => {
    try {
      if (!window.ethereum) return console.log("Install MetaMask");
      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      });
      if (accounts.length) {
        setCurrentAccount(accounts[0]);
      } else {
        console.log("No Account Found");
      }
    } catch (error) {
      console.log("Something went wrong while connecting to wallet");
    }
  };

  useEffect(() => {
    checkIFWalletConnected();
  }, []);

  // ---- Connect Wallet Function
  const connectWallet = async () => {
    try {
      if (!window.ethereum) return console.log("Install MetaMask");
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setCurrentAccount(accounts[0]);
      window.location.reload();
    } catch (error) {
      console.log("Error while connecting to wallet", error);
    }
  };

  // Upload to IPFS function
  const uploadToIpfs = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return uploadToPinata(formData);
  };

  // Create NFT function
  const createNFT = async (name, price, fileUrl, description, router) => {
    if (!name || !description || !price || !fileUrl)
      throw new Error("Name, description, price, and image are required.");

    const url = await uploadToPinata(
      JSON.stringify({ name, description, image: fileUrl }),
      "application/json",
    );
    await createSale(url, price);
    router.push("/searchPage");
  };

  // --- createSale function
  const createSale = async (url, formInputPrice, isReselling, id) => {
    try {
      const price = ethers.utils.parseUnits(formInputPrice, "ether");
      const contract = await connectingWithSmartContract();
      let listingPrice;
      try {
        listingPrice = await contract.getListingPrice();
      } catch (error) {
        if (error && error.code === ethers.errors.CALL_EXCEPTION) {
          throw new Error(
            `The contract at ${NFTMarketplaceAddress} on the selected network does not expose getListingPrice(). Redeploy NFTMarketplace and use the exact deployed address.`,
          );
        }
        throw error;
      }

      const transaction = !isReselling
        ? await contract.createToken(url, price, {
            value: listingPrice.toString(),
          })
        : await contract.reSellToken(id, price, {
            value: listingPrice.toString(),
          });

      await transaction.wait();

      console.log(transaction);
    } catch (error) {
      console.log("Error while creating sale", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      if (/nonce too high|expected nonce/i.test(errorMessage)) {
        throw new Error(
          "MetaMask has a stale transaction nonce for this Hardhat account. In MetaMask, open Settings > Advanced and clear the activity data for the localhost network, then retry. If you restarted Hardhat, redeploy NFTMarketplace and update Context/constants.js first.",
        );
      }
      throw error;
    }
  };

  // -- FETCHNFTS FUNCTION
  const fetchNFTs = useCallback(async () => {
    try {
      const provider = new ethers.providers.JsonRpcProvider(
        "http://127.0.0.1:8545/",
      );
      const contract = fetchContract(provider);
      const data = await contract.fetchMarketItem();

      const items = await Promise.all(
        data.map(
          async ({ tokenId, seller, owner, price: unformattedPrice }) => {
            const tokenURI = await contract.tokenURI(tokenId);
            const {
              data: { image, name, description },
            } = await axios.get(tokenURI);
            const price = ethers.utils.formatUnits(
              unformattedPrice.toString(),
              "ether",
            );

            return {
              price,
              tokenId: tokenId.toNumber(),
              seller,
              owner,
              image,
              name,
              description,
              tokenURI,
            };
          },
        ),
      );
      return items;
    } catch (error) {
      console.error("Error while fetching NFTs", error);
      throw error;
    }
  }, []);

  // FETCHING MY NFT OR LISTED NFTs
  const fetchMyNFTsOrListedNFTs = async (type) => {
    try {
      const contract = await connectingWithSmartContract();
      const data =
        type === "fetchItemsListed"
          ? await contract.fetchItemsListed()
          : await contract.fetchMyNFT();

      const items = await Promise.all(
        data.map(
          async ({ tokenId, seller, owner, price: unformattedPrice }) => {
            const tokenURI = await contract.tokenURI(tokenId);
            const {
              data: { image, name, description },
            } = await axios.get(tokenURI);
            const price = ethers.utils.formatUnits(
              unformattedPrice.toString(),
              "ether",
            );

            return {
              price,
              tokenId: tokenId.toNumber(),
              seller,
              owner,
              image,
              name,
              description,
              tokenURI,
            };
          },
        ),
      );
      return items;
    } catch (error) {
      console.log("Error while fetching listed nfts", error);
    }
  };

  // BUY NFTs Function
  const buyNFT = async (nft) => {
    try {
      const contract = await connectingWithSmartContract();
      const price = ethers.utils.parseUnits(nft.price.toString(), "ether");
      const transaction = await contract.createMarketSale(nft.tokenId, {
        value: price,
      });
      await transaction.wait();
    } catch (error) {
      console.log("Error while buying NFT", error);
    }
  };

  return (
    <NFTMarketplaceContext.Provider
      value={{
        checkIFWalletConnected,
        titleData,
        connectWallet,
        uploadToIpfs,
        createNFT,
        fetchNFTs,
        fetchMyNFTsOrListedNFTs,
        buyNFT,
        currentAccount,
      }}
    >
      {children}
    </NFTMarketplaceContext.Provider>
  );
};
