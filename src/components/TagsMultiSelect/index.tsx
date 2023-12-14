import { useGetAllTagsQuery } from "@/store/features/api/apiSlice";
import { useEffect, useMemo, useState } from "react";
import { Controller } from "react-hook-form";
import Select, { StylesConfig, components } from "react-select";
import ManageTagsOffcanvas from "../ManageTagsOffcanvas";
import { Button } from "react-bootstrap";
import { Tag } from "@/types/tags";

type PropType = {
  placeholder?: string;
  control: any;
  value?: any;
};

const TagsMultiSelect = ({ placeholder, control, value }: PropType) => {
  const { data: tags } = useGetAllTagsQuery([]);
  const [showManageTags, setShowManageTags] = useState(false);
  const handleShowManageTags = (val: boolean) => {
    setShowManageTags(val);
  };
  const handleCloseManageTags = () => setShowManageTags(false);

  // const tagList = tags?.data.tags.map((tag: any) => ({
  //   value: tag.guid,
  //   label: tag.name,
  // }));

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
    }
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

  // function setApplicationTagValue() {
  //   var tagListA = tagList?.map((tag) => {
  //     let tagLabel = tag.name;
  //     if (tag.emoji !== null && tag.emoji !== undefined) {
  //       tagLabel = tag.emoji + " " + tag.name;
  //     }
  //     return {
  //       label: tagLabel,
  //       value: tag?.id?.toString(),
  //       bgcolor: tag.bgColor,
  //       textColor: tag.textColor,
  //     };
  //   });

  //   if (tagList?.length > 0) {
  //     setSelectedTags([...tagList]);
  //     setApplicationTag([...tagList]);
  //   } else if (tagList?.length == 0) {
  //     //setSelectedTags([]);
  //     //setApplicationTag([]);
  //   }
  // }

  // useEffect(() => {
  //   // submission tag
  //   setApplicationTagValue();
  // });

  // const finalSubmissionTags = useMemo(() => {
  //   let existingSubmissionTags = tagList?.map((tag) => {
  //     return {
  //       tag_id: tag?.id,
  //       // taggable_id: submissionId,
  //       status: "no_change",
  //     };
  //   });

  //   let finalTags = existingSubmissionTags || [];

  //   if (!applicationTag || applicationTag?.length === 0) {
  //     finalTags = finalTags?.map((tag) => {
  //       return {
  //         ...tag,
  //         status: "remove",
  //       };
  //     });
  //     return finalTags;
  //   } else {
  //     let newTags = [];

  //     for (let i = 0; i < applicationTag?.length; i++) {
  //       let appTag = applicationTag[i];
  //       let existingTag = existingSubmissionTags?.find(
  //         (j) => Number(j?.tag_id) === Number(appTag?.value)
  //       );

  //       //if the current application tag not found in the existing tags, then add tag in the list
  //       if (!existingTag) {
  //         newTags.push({
  //           tag_id: appTag.value,
  //           // taggable_id: submissionId,
  //           status: "add",
  //         });
  //       }
  //     }

  //     finalTags = [...finalTags, ...newTags];
  //   }

  //   for (let i = 0; i < existingSubmissionTags?.length; i++) {
  //     let existingTag = existingSubmissionTags[i];
  //     let findExistingTag = applicationTag?.find(
  //       (i) => Number(i.value) === Number(existingTag.tag_id)
  //     );

  //     if (!findExistingTag) {
  //       finalTags = finalTags.map((tag) => {
  //         if (Number(tag.tag_id) === Number(existingTag?.tag_id)) {
  //           return {
  //             ...tag,
  //             status: "remove",
  //           };
  //         }
  //         return tag;
  //       });
  //     }
  //   }

  //   return finalTags;
  // }, [applicationTag, tagList]);

  // const handleShowTagModal = (value: any,) => {
  //   setIsTagCreateForm(formType);
  //   setShowTagModal(value);
  //   let tagList = applicationTag.length>0 ? applicationTag : selectedTag;
  //   if(tagOptions.length>0){
  //     const updatedTagsList = tagList.filter((item1: any) => {
  //       return tagOptions.some((item2: any) => item2.value == item1.value);
  //     });
  //     setApplicationTag(updatedTagsList);
  //   }else{
  //     setApplicationTag(tagList);
  //   }
  // };

  // const handleTagInputChange = (inputValue: any) => {
  //   setTagSearchQuery(inputValue);
  // };

  // const handleFilterOption = (option: any, rawInput: any) => {
  //   // Implement your custom filtering logic here.
  //   return option.label.includes(rawInput.toLowerCase());
  // };

  // const tagOptions = existingTags?.filter((tag: any) => {
  //   return handleFilterOption(tag, tagSearchQuery);
  // });

  // const handleSelectChange = (newValue: any) => {
  //   const newSelection = newValue?.filter(
  //     (option: any) => !previousSelection?.includes(option)
  //   );
  //   setApplicationTag(newValue);
  //   setPreviousSelection(newValue);
  // };

  return (
    <>
      <Select
        closeMenuOnSelect={false}
        isMulti
        placeholder={<div className="select-placeholder-text">{"Search Application Tags"}</div>}
        // placeholder="Search Application Tags"
        // value={applicationTag}
        styles={customStyles}
        isSearchable={true}
        // onInputChange={handleTagInputChange}
        // onChange={handleSelectChange}
        maxMenuHeight={150}
        options={existingTags}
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
  );
};

export default TagsMultiSelect;
