import { InputProps } from "@/types";
import { Form } from "react-bootstrap";

interface Props extends InputProps {
  ref?: any;
}

const SingleChoice = ({ ref, className}: Props) => {
  return (
    <Form.Group className={`mb-3 d-flex ${className}`}>
      <Form.Check id="yes" type="radio" label="Yes" value="yes" ref={ref} />
      <Form.Check id="no" type="radio" label="No" value="no" ref={ref} />
    </Form.Group>
  );
};

export default SingleChoice;
