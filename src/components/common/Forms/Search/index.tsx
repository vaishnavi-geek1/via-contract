import React from "react";
import { Form, InputGroup } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  placeholder: string;
  handleSearchChange?: any;
};

const Search = ({ placeholder, handleSearchChange }: PropType) => {
  return (
    <Form.Group className="pe-lg-3 pe-md-4 pe-xl-3">
      <Form.Label htmlFor="search123" className={`${styles.hide} d-sm-block d-none`}>
        Search
      </Form.Label>
      <div className={styles.search__container}>
        <Form.Control
          id="search123"
          placeholder={placeholder}
          onChange={handleSearchChange}
          aria-label={placeholder}
        />
        <div className={styles.search__icon}>
          <span aria-hidden="true" className="bi bi-search"></span>
        </div>
      </div>
    </Form.Group>
  );
};

export default Search;
