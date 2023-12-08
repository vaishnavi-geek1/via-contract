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
      <Form.Label>Search</Form.Label>
      {/* <InputGroup> */}
      <Form.Control
        // className="border-end-0"
        placeholder={placeholder}
        onChange={handleSearchChange}
      />
      {/* <InputGroup.Text
          className={`${styles.search__icon} border-start-0 bg-body pe-none`}
        > */}
      <div className={styles.search__icon}>
        <i className="bi bi-search"></i>
      </div>
      {/* </InputGroup.Text> */}
      {/* </InputGroup> */}
    </Form.Group>
  );
};

export default Search;
