import React from "react";
import { Form, InputGroup } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  placeholder: string;
  handleSearchChange?: any;
};

const Search = ({ placeholder, handleSearchChange }: PropType) => {
  return (
    <Form.Group className={`${styles.search__container} pe-3`}>
      <Form.Label htmlFor={placeholder} className="d-sm-block d-none">
        Search
      </Form.Label>
      <div className={styles.search__container}>
        <Form.Control
          aria-label="Search"
          placeholder={placeholder}
          onChange={handleSearchChange}
        />
        <div className={styles.search__icon}>
          <i className="bi bi-search"></i>
        </div>
      </div>
    </Form.Group>
  );
};

export default Search;
