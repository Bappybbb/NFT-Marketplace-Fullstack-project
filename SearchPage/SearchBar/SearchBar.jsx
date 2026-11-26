import { BsSearch, BsArrowRight } from "react-icons/bs";

// INTERNAL IMPORT
import Style from "./SearchBar.module.css";

const SearchBar = ({ value, onSearch }) => (
  <div className={Style.SearchBar}>
    <div className={Style.SearchBar_box}>
      <BsSearch className={Style.SearchBar_box_icon} />
      <input
        type="search"
        placeholder="Search NFTs by name, description, or ID"
        value={value}
        onChange={(event) => onSearch(event.target.value)}
      />
      <BsArrowRight className={Style.SearchBar_box_icon} />
    </div>
  </div>
);

export default SearchBar
