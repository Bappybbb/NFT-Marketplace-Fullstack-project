import { useContext, useEffect, useState } from "react";

// INTERNAL IMPORT
import Style from "../styles/searchPage.module.css";
import { Slider, Brand } from "../components/componentsindex";
import { SearchBar } from "../SearchPage/SearchBarIndex";
import { Filter } from "../components/componentsindex";
import { NFTCardTwo, Banner } from "../collectionPage/collectionIndex";
import images from "../img";

// SMART CONTRACT IMPORT
import { NFTMarketplaceContext } from "../Context/NFTMarketplaceContext";

const SearchPage = () => {
  const { fetchNFTs } = useContext(NFTMarketplaceContext);
  const [nfts, setNfts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    const loadNFTs = async () => {
      try {
        const items = await fetchNFTs();
        if (!Array.isArray(items)) {
          throw new Error("The marketplace returned an invalid NFT list.");
        }
        if (isCurrent) {
          setNfts([...items].reverse());
        }
      } catch (error) {
        if (isCurrent) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load NFTs from the marketplace.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    };

    loadNFTs();
    return () => {
      isCurrent = false;
    };
  }, [fetchNFTs]);

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredNFTs = nfts.filter((nft) => {
    const searchableText = [
      nft.name,
      nft.description,
      nft.tokenId,
      nft.price,
      nft.seller,
    ]
      .filter((value) => value !== null && value !== undefined)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedSearch);
  });

  return (
    <div className={Style.searchPage}>
      <Banner bannerImage={images.creatorbackground3} />
      <SearchBar value={searchTerm} onSearch={setSearchTerm} />
      <Filter />
      {isLoading ? (
        <p role="status">Loading marketplace listings...</p>
      ) : loadError ? (
        <p role="alert">{loadError}</p>
      ) : filteredNFTs.length ? (
        <NFTCardTwo NFTData={filteredNFTs} />
      ) : (
        <p>
          {nfts.length
            ? "No NFTs match your search."
            : "No NFTs are currently listed."}
        </p>
      )}
      <Slider />
      <Brand />
    </div>
  );
};

export default SearchPage;
