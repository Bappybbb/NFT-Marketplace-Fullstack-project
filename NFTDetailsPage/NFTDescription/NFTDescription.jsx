import { useState } from "react";
import { MdCloudUpload } from "react-icons/md";
import {
  TiSocialFacebook,
  TiSocialLinkedin,
  TiSocialTwitter,
  TiSocialYoutube,
  TiSocialInstagram,
} from "react-icons/ti";

// INTERNAL IMPORT
import Style from "./NFTDescription.module.css";

const shortenAddress = (address) =>
  typeof address === "string" && address.length > 12
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : address || "Unavailable";

const NFTDescription = ({ nft }) => {
  const [social, setSocial] = useState(false);
  const openSocial = () => setSocial((value) => !value);

  return (
    <div className={Style.NFTDescription}>
      <div className={Style.NFTDescription_box}>
        {/* part one */}
        <div className={Style.NFTDescription_box_share}>
          <p>Marketplace listing</p>
          <div className={Style.NFTDescription_box_share_box}>
            <button
              type="button"
              className={Style.NFTDescription_box_share_box_action}
              onClick={openSocial}
              aria-label="Share NFT"
              aria-expanded={social}
            >
              <MdCloudUpload
                className={Style.NFTDescription_box_share_box_icon}
                aria-hidden="true"
              />
            </button>
            {social && (
              <div className={Style.NFTDescription_box_share_box_social}>
                <a href="#">
                  <TiSocialFacebook /> Facebook
                </a>
                <a href="#">
                  <TiSocialLinkedin />
                  Linkedin
                </a>
                <a href="#">
                  <TiSocialTwitter /> Twitter
                </a>
                <a href="#">
                  <TiSocialYoutube /> Youtube
                </a>
                <a href="#">
                  <TiSocialInstagram /> Instagram
                </a>
              </div>
            )}
          </div>
        </div>

        {/* part two */}
        <div className={Style.NFTDescription_box_profile}>
          <h1>{nft.name }   #{nft.tokenId}</h1>
          <div className={Style.NFTDescription_box_profile_box}>
            <div className={Style.NFTDescription_box_profile_box_left}>
              <div className={Style.NFTDescription_box_profile_box_left_info}>
                <small>Seller</small>
                <span>{shortenAddress(nft.seller)}</span>
              </div>
            </div>
            <div className={Style.NFTDescription_box_profile_box_right}>
              <div>
                <small>Escrow owner</small>
                <span>{shortenAddress(nft.owner)}</span>
              </div>
            </div>
          </div>

          <div className={Style.NFTDescription_box_profile_box_profile_bidding}>
            <p>Listing details</p>
            <div
              className={
                Style.NFTDescription_box_profile_box_profile_bidding_box_price
              }
            >
              <div
                className={
                  Style.NFTDescription_box_profile_box_profile_bidding_box_price_bid
                }
              >
                <small>Price</small>
                <p>{nft.price ? `${nft.price} ETH` : "Unavailable"}</p>
              </div>
              <span>Token Id {nft.tokenId}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTDescription;
