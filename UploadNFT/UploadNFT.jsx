import React, { useState } from "react";
import { MdOutlineHttp, MdOutlineAttachFile } from "react-icons/md";
import { TiTick, TiSocialInstagram } from "react-icons/ti";
import Image from "next/image";
import { useRouter } from "next/router";

//INTERNAL IMPORT
import Style from "./UploadNFT.module.css";
import images from "../img";
import { Button } from "../components/componentsindex";
import { DropZone } from "../UploadNFT/uploadNFTIndex";

const UploadNFT = ({ uploadToIpfs, createNFT }) => {
  const [price, setPrice] = useState("");
  const [active, setActive] = useState(0);
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [royalities, setRoyalities] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [category, setCategory] = useState("");
  const [properties, setProperties] = useState("");
  const [image, setImage] = useState(null);
  const [createError, setCreateError] = useState("");
  const router = useRouter();

  const handleCreateNFT = async () => {
    setCreateError("");
    try {
      await createNFT(name, price, image, description, router);
    } catch (error) {
      setCreateError(
        error instanceof Error ? error.message : "Could not create NFT.",
      );
    }
  };

  const categoryArray = [
    { image: images.nft_image_1, category: "Sports" },
    { image: images.nft_image_2, category: "Art" },
    { image: images.nft_image_3, category: "Digital" },
    { image: images.nft_image_1, category: "Music" },
    { image: images.nft_image_2, category: "Time" },
    { image: images.nft_image_3, category: "Photography" },
  ];

  return (
    <div className={Style.upload}>
      <DropZone
        title="JPG,PNG,WEBM,MAX 1000MB"
        heading="Drag & drop file"
        subHeading="or Browse media on your device"
        name={name}
        website={website}
        description={description}
        royalities={royalities}
        fileSize={fileSize}
        category={category}
        properties={properties}
        setImage={setImage}
        uploadToIpfs={uploadToIpfs}
      />

      <div className={Style.upload_box}>
        {/* Name field */}
        <div className={Style.From_box_input}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="bappy hasan"
            className={Style.From_box_input_userName}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Price field */}
        <div className={Style.From_box_input}>
          <label htmlFor="price">Price</label>
          <input
            type="text"
            id="price"
            placeholder="Price"
            className={Style.From_box_input_userName}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className={Style.From_box_input}>
          <label htmlFor="website">Website</label>
          <div className={Style.From_box_input_box}>
            
            <input
              type="text"
              id="website"
              placeholder="website"
              className={Style.From_box_input_userName}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <p className={Style.upload_box_input_para}>
            Ciecrypt will include a link to this URL on this item's details
            page, so that users can click to learn more about it. You are
            welcome to link to your own webpage with more details.
          </p>
        </div>
        <div className={Style.From_box_input}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            cols={30}
            rows={6}
            placeholder="something about yourself in few words"
            onChange={(e) => setDescription(e.target.value)}
          />
          <p>
            The description will be included on the item's details page
            underneath its image. Markdown syntax is supported.
          </p>
        </div>
        <div className={Style.From_box_input}>
          <label htmlFor="collection">Choose collection</label>
          <p className={Style.upload_box_input_para}>
            Choose an existing collection or create a new one
          </p>

          <div className={Style.upload_box_slider_div}>
            {categoryArray.map((el, i) => (
              <div
                className={`${Style.upload_box_slider} ${
                  active === i + 1 ? Style.active : ""
                }`}
                key={i + 1}
                onClick={() => {
                  setActive(i + 1);
                  setCategory(el.category);
                }}
              >
                <div className={Style.upload_box_slider_box}>
                  <div className={Style.upload_box_slider_box_img}>
                    <Image
                      src={el.image}
                      alt="background image"
                      width={70}
                      height={70}
                      className={Style.upload_box_slider_box_img_img}
                    />
                  </div>
                  <div className={Style.upload_box_slider_box_img_icon}>
                    <TiTick />
                  </div>
                </div>
                <p>Crypto Legend - Professor</p>
              </div>
            ))}
          </div>
        </div>
        <div className={Style.From_box_input_social}>
          <div className={Style.From_box_input}>
            <label htmlFor="royalties">Royalties</label>
            <div className={Style.From_box_input_box}>
              <div className={Style.From_box_input_box_icon}>
                <MdOutlineAttachFile />
              </div>
              <input
                type="text"
                id="royalties"
                placeholder="20%"
                onChange={(e) => setRoyalities(e.target.value)}
              />
            </div>
          </div>

          <div className={Style.From_box_input}>
            <label htmlFor="size">Size</label>
            <div className={Style.From_box_input_box}>
              <div className={Style.From_box_input_box_icon}>
                <TiSocialInstagram />
              </div>
              <input
                type="text"
                id="size"
                placeholder="165MB"
                onChange={(e) => setFileSize(e.target.value)}
              />
            </div>
          </div>

          <div className={Style.From_box_input}>
            <label htmlFor="properties">Properties</label>
            <div className={Style.From_box_input_box}>
              <div className={Style.From_box_input_box_icon}>
                <TiSocialInstagram />
              </div>
              <input
                type="text"
                id="properties"
                placeholder="Properties"
                onChange={(e) => setProperties(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className={Style.upload_box_btn}>
          <Button
            btnName="Upload"
            handleClick={handleCreateNFT}
            classStyle={Style.upload_box_btn_style}
          />
          <Button
            btnName="Preview"
            handleClick={() => {}}
            classStyle={Style.upload_box_btn_style}
          />
        </div>
        {createError && <p role="alert">{createError}</p>}
      </div>
    </div>
  );
};

export default UploadNFT;
