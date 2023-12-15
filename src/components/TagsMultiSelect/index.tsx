import { useGetAllTagsQuery } from "@/store/features/api/apiSlice";
import { useEffect, useMemo, useState } from "react";
import Select, { StylesConfig, components } from "react-select";
import ManageTagsOffcanvas from "../ManageTagsOffcanvas";
import { Button } from "react-bootstrap";
import { Tag } from "@/types/tags";
import { on } from "events";
import { Controller } from "react-hook-form";

type PropType = {
  placeholder?: string;
  control: any;
  value?: any;
  isLoading?: boolean;
};

const TagsMultiSelect = ({
  placeholder,
  control,
  value,
  isLoading,
}: PropType) => {
  const { data: tags } = useGetAllTagsQuery([]);
  const [showManageTags, setShowManageTags] = useState(false);
  const handleShowManageTags = (val: boolean) => {
    setShowManageTags(val);
  };
  const handleCloseManageTags = () => setShowManageTags(false);

  const [applicationTag, setApplicationTag] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [previousSelection, setPreviousSelection] = useState([]);
  const [showTagModal, setShowTagModal] = useState(false);
  const [tagSearchQuery, setTagSearchQuery] = useState("");
  const [isTagCreateForm, setIsTagCreateForm] = useState("create");

  const existingTags = tags?.data.tags.map((tag: Tag) => {
    let tagLabel = tag.name;
    if (tag.tagEmoji !== null && tag.tagEmoji !== undefined) {
      tagLabel = tag.tagEmoji.split(",").join("").trim() + " " + tag.name;
    }
    return {
      label: tagLabel,
      value: tag.guid,
      name: tag.name.toLowerCase(),
      description: tag.description,
      bgColor: tag.tagColor.bgHexCode,
      textColor: tag.tagColor.fontHexCode,
    };
  });

  const customStyles = {
    control: (styles: any) => ({ ...styles, backgroundColor: "white" }),
    option: (styles: any, { data }: any) => ({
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
    multiValue: (styles: any, { data }: any) => ({
      ...styles,
      backgroundColor: data.bgColor,
    }),
    multiValueLabel: (styles: any, { data }: any) => ({
      ...styles,
      color: data.textColor,
      fontWeight: "700",
      fontSize: "14px",
    }),
    multiValueRemove: (styles: any, { data }: any) => ({
      ...styles,
      padding: "4px 6px",
      margin: "0 0 0 1px",
    }),
    placeholder: (styles: any) => {
      return {
        ...styles,
        fontSize: "14px",
      };
    },
    clearIndicator: (styles: any) => {
      return {
        ...styles,
        cursor: "pointer",
      };
    },
  };

  const CustomFooter = () => {
    return (
      <div>
        <Button
          variant="link"
          className="text-decoration-none"
          onClick={() => handleShowManageTags(true)}
        >
          <i className="bi bi-pencil pe-2"></i>

          <span>Edit / Create Tags</span>
        </Button>
      </div>
    );
  };

  const handleTagInputChange = (inputValue: any) => {
    setTagSearchQuery(inputValue);
  };

  // const handleSelectChange = (newValue: any) => {
  //   const newSelection = newValue?.filter(
  //     (option) => !previousSelection?.includes(option)
  //   );
  //   console.log(newSelection)
  //   setApplicationTag(newValue);
  //   setPreviousSelection(newValue);
  // };

  return (
    <Controller
      control={control}
      name="tags"
      render={({ field: { onChange, value, ref } }: any) => (
        <>
          <Select
            ref={ref}
            name="tags"
            closeMenuOnSelect={false}
            isMulti
            placeholder={placeholder ? placeholder : "Select Organization Tags"}
            styles={customStyles}
            isSearchable={true}
            isLoading={isLoading}
            maxMenuHeight={150}
            options={existingTags}
            value={
              value ? value : existingTags?.find((c: any) => c.value === value)
            }
            onChange={(e) => {
              let tags = {
                guid: e?.map((tag: any) => tag.value),
              };
              onChange(tags);
            }}
            components={{
              Menu: ({ children, ...props }) => (
                <components.Menu {...props}>
                  {children}
                  <CustomFooter />
                </components.Menu>
              ),
            }}
          />
          <ManageTagsOffcanvas
            show={showManageTags}
            handleClose={handleCloseManageTags}
            handleShow={handleShowManageTags}
          />
        </>
      )}
    />
  );
};

export default TagsMultiSelect;
