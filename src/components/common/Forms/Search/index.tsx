import React from "react";
import { Form, InputGroup } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  placeholder: string;
  handleSearchChange?: any;
};

const Search = ({ placeholder, handleSearchChange }: PropType) => {
  // const handleSearchChange = (e: any) => {
  //   if (!e.target.value) return setSearchResults(data);
  //   const result = data.filter((item: any) => item.content.includes(e.target.value));
  //   setSearchResults(result);
  // };
  return (
    <Form.Group className={`${styles.search__container} pe-3`}>
      <Form.Label>Search</Form.Label>
      <InputGroup>
        <Form.Control
          className="border-end-0"
          placeholder={placeholder}
          onChange={handleSearchChange}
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
