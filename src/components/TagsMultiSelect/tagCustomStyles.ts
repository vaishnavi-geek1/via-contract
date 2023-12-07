import { StylesConfig } from "react-select";

export const customStyles: StylesConfig = {
  control: (styles) => ({ ...styles, backgroundColor: "white" }),
  option: (styles, { data }: any) => ({
    ...styles,
    width: "max-content",
    marginTop: "7px",
    marginLeft: "7px",
    padding: "4px 8px",
    gap: "4px",
    fontSize: "14px",
    fontWeight: "700",
    borderRadius: "4px",
    display: "flex",
    color: data.textColor,
    backgroundColor: data.bgColor,
  }),
  multiValue: (styles, { data }: any) => ({
    ...styles,
    backgroundColor: data.bgColor,
  }),
  multiValueLabel: (styles, { data }: any) => ({
    ...styles,
    color: data.textColor,
    fontWeight: "700",
    fontSize: "14px",
  }),
  multiValueRemove: (styles, { data }: any) => ({
    ...styles,
    padding: "4px 6px",
    color: data.textColor,
    ":hover": {
      backgroundColor: data.textColor,
      color: "white",
    },
  }),
  placeholder: (styles: any) => {
    return {
      ...styles,
      fontSize: "14px",
    };
  },
};