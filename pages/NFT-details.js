import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";

// INTERNAL IMPORT
import { Category, Brand } from "../components/componentsindex";
import NFTDetailsPage from "../NFTDetailsPage/NFTDetailsPage";

// IMPORT SMART CONTRACT DATA
import { NFTMarketplaceContext } from "../Context/NFTMarketplaceContext";

const NFTDetails = () => {
  const { fetchNFTs } = useContext(NFTMarketplaceContext);
  const router = useRouter();
  const [nft, setNft] = useState(null);
  const [loadedTokenId, setLoadedTokenId] = useState(null);
  const [loadError, setLoadError] = useState("");
  const requestedTokenId = Array.isArray(router.query.tokenId)
    ? router.query.tokenId[0]
    : router.query.tokenId;
  const isLoading =
    !router.isReady || loadedTokenId !== requestedTokenId;

  useEffect(() => {
    if (!router.isReady) return;

    let isCurrent = true;

    const loadNFT = async () => {
      try {
        if (!requestedTokenId) {
          throw new Error("No NFT token ID was provided.");
        }

        const items = await fetchNFTs();
        const foundNFT = items.find(
          (item) => String(item.tokenId) === requestedTokenId,
        );
        if (!foundNFT) {
          throw new Error("This NFT is not currently listed for sale.");
        }

        if (isCurrent) {
          setNft(foundNFT);
          setLoadError("");
        }
      } catch (error) {
        if (isCurrent) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load this NFT.",
          );
        }
      } finally {
        if (isCurrent) setLoadedTokenId(requestedTokenId);
      }
    };

    loadNFT();
    return () => {
      isCurrent = false;
    };
  }, [fetchNFTs, requestedTokenId, router.isReady]);

  return (
    <div>
      {isLoading ? (
        <p role="status">Loading NFT...</p>
      ) : loadError ? (
        <p role="alert">{loadError}</p>
      ) : (
        <NFTDetailsPage nft={nft} />
      )}
      <Category />
      <Brand />
    </div>
  );
};

export default NFTDetails;
