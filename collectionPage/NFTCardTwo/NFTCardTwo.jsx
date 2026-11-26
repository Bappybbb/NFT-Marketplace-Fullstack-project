import { useState } from "react";
import Image from "next/image";
import { BsImage } from "react-icons/bs";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import Link from "next/link";

// INTERNAL IMPORT
import Style from "./NFTCardTwo.module.css";

/* ============================================
   SINGLE CARD
   ============================================ */
const NFTCard = ({ src, index, name, price, tokenId, seller }) => {
  const [liked, setLiked] = useState(false);

  const displayTokenId = tokenId ?? index + 1;
  const sellerLabel =
    typeof seller === "string"
      ? `${seller.slice(0, 6)}...${seller.slice(-4)}`
      : "";
  const priceLabel =
    price !== null && price !== undefined && price !== ""
      ? `${price} ETH`
      : "—";

  const card = (
    <div className={Style.NFTCardTwo_box}>
        {/* IMAGE + OVERLAY */}
        <div className={Style.NFTCardTwo_box_media}>
          <Image
            className={Style.NFTCardTwo_box_img_img}
            src={src}
            alt={name || `NFT #${displayTokenId}`}
            width={500}
            height={500}
          />

          <div className={Style.NFTCardTwo_box_like}>
            <BsImage className={Style.NFTCardTwo_box_like_icon} />
            <button
              type="button"
              className={Style.NFTCardTwo_box_like_btn}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setLiked((value) => !value);
              }}
              aria-pressed={liked}
              aria-label={liked ? "Unlike" : "Like"}
            >
              {liked ? <AiFillHeart /> : <AiOutlineHeart />}
            </button>
          </div>
        </div>

        {/* INFO */}
        <div className={Style.NFTCardTwo_box_info}>
          <div className={Style.NFTCardTwo_box_info_left}>
            <p>{name || `NFT #${displayTokenId}`}</p>
            {sellerLabel && <small>Seller {sellerLabel}</small>}
          </div>
          <small>#{displayTokenId}</small>
        </div>

        {/* PRICE */}
        <div className={Style.NFTCardTwo_box_price}>
          <div className={Style.NFTCardTwo_box_price_box}>
            <small>Price</small>
            <p>{priceLabel}</p>
          </div>
          <p className={Style.NFTCardTwo_box_price_stock}>
            <span>Marketplace listing</span>
          </p>
        </div>
    </div>
  );

  if (tokenId === null || tokenId === undefined) {
    return <div className={Style.NFTCardTwo_box_link}>{card}</div>;
  }

  return (
    <Link
      href={{
        pathname: "/NFT-details",
        query: { tokenId },
      }}
      className={Style.NFTCardTwo_box_link}
    >
      {card}
    </Link>
  );
};

/* ============================================
   IMAGE SOURCE HELPER
   ============================================ */
const getImageSource = (item) => {
  const candidate =
    typeof item === "string" ? item : item && (item.image || item.src);
  const src =
    typeof candidate === "string" ? candidate : candidate && candidate.src;

  return typeof src === "string" ? src.trim() || null : null;
};

/* ============================================
   GRID
   ============================================ */
const NFTCardTwo = ({ NFTData = [] }) => {
  const cards = NFTData.map((item, index) => {
    const data = item && typeof item === "object" ? item : {};
    return {
      src: getImageSource(item),
      index,
      name: data.name,
      price: data.price,
      tokenId: data.tokenId,
      seller: data.seller,
    };
  }).filter(({ src }) => src); // খালি src বাদ

  return (
    <div className={Style.NFTCardTwo}>
      {cards.map((nft) => (
        <NFTCard key={nft.tokenId ?? nft.index} {...nft} />
      ))}
    </div>
  );
};

export default NFTCardTwo;
