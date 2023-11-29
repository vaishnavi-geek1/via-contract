import React from "react";
import { Form, InputGroup } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  placeholder: string;
  setSearchTerm: (value: string) => void;
};

const Search = ({ placeholder, setSearchTerm }: PropType) => {
  return (
    <Form.Group className={`${styles.search__container} pe-3`}>
      <Form.Label>Search</Form.Label>
      <InputGroup>
        <Form.Control
          className="border-end-0"
          placeholder={placeholder}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
        />
        <InputGroup.Text
          className={`${styles.search__icon} border-start-0 bg-body`}
        >
          <i className="bi bi-search"></i>
        </InputGroup.Text>
      </InputGroup>
    </Form.Group>
  );
};

export default Search;
