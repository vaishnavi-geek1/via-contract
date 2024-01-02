import React from "react";
import { Form, InputGroup } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  placeholder: string;
  handleSearchChange?: any;
};

const Search = ({ placeholder, handleSearchChange }: PropType) => {
  return (
    <Form.Group className={`${styles.search__container} pe-lg-3 pe-md-4 pe-xl-3`}>
      <Form.Label htmlFor={placeholder} className="d-sm-block d-none">
        Search
      </Form.Label>
      <div className={styles.search__container}>
        <Form.Control
          name={placeholder}
          id={placeholder}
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
