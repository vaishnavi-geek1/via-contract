import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { Button, Form, InputGroup, Offcanvas } from "react-bootstrap";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import Picker, { EmojiStyle } from "emoji-picker-react";
import { nunito } from "@/app/fonts";
import ConfirmDeletion from "../common/ConfirmDeletion";
import { useGetTagColorsQuery } from "@/store/features/api/apiSlice";
import { z } from "zod";
import { TagSchema } from "@/schema/TagSchema";
import { zodResolver } from "@hookform/resolvers/zod";

export interface TagColor {
  guid: string;
  displayName: string;
  bgHexCode: string;
  fontHexCode: string;
  identifier: string;
  orderId: number;
}

type TagSchema = z.infer<typeof TagSchema>;

type PropType = {
  show: boolean;
  handleClose: any;
  handleShow: any;
};

const ManageTagsOffcanvas = ({ show, handleClose, handleShow }: PropType) => {
  const { data: tagColors } = useGetTagColorsQuery(null);
  const tagList = [
    {
      id: "1",
      label: "Needs Attention",
      name: "Needs Attention",
      emoji: "🔥",
      description: "",
      textColor: "#004C33",
      bgColor: "#99F5D4",
    },
    {
      id: "2",
      label: "Highly Rated",
      name: "Highly Rated",
      emoji: "🌟",
      description: "",
      textColor: "#552240",
      bgColor: "#FFCEED",
    },
    {
      id: "3",
      label: "Contract Upheld",
      name: "Contract Upheld",
      emoji: "👍",
      description: "",
      textColor: "#653603",
      bgColor: "#FFDDB3",
    },
    {
      id: "4",
      label: "No Longer Relevant",
      name: "No Longer Relevant",
      emoji: "🗑️",
      description: "No longer needed, keeping for reten.",
      textColor: "#681611",
      bgColor: "#FFD0C9",
    },

    {
      id: "5",
      label: "Partner School",
      name: "Partner School",
      emoji: "🤝",
      description: "Campus is a Sister School",
      textColor: "#03484D",
      bgColor: "#99F0F6",
    },
  ];

  const tagNameLength = 30;
  const tagDescriptionLength = 50;
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [tagID, setTagID] = useState("");
  const [tagName, setTagName] = useState("");
  const [tagDescription, setTagDescription] = useState("");
  const [selectedEmojis, setSelectedEmojis] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [submissionTagColor, setSubmissionTagColor] = useState(8);
  const [isEdit, setIsEdit] = useState(false);
  const [showCreateButton, setShowCreateButton] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
    register,
    setValue,
    reset,
  } = useForm<TagSchema>({
    resolver: zodResolver(TagSchema),
  });

  console.log("errors", errors);

  const onSubmit: SubmitHandler<TagSchema> = async (data) => {
    console.log(data);
  };

  const handleCreateTag = () => {
    reset();
    setValue("name", "");
    setValue("description", "");
    setTagID("");
    setIsEdit(false);
    setShowCreateForm(true);
    setTagName("");
    setSubmissionTagColor(8);
    setSelectedEmojis("");
    setTagID("");
    setTagDescription("");
    document.getElementById("tag_name")?.focus();
  };

  const showEditForm = (tag: any) => {
    reset();
    setShowCreateForm(true);
    setIsEdit(true);
    setTagDescription("");
    setTagName(tag.name);
    setValue("name", tag.name);
    setSubmissionTagColor(tag.id);
    setSelectedEmojis(tag.emoji);
    setTagID(tag.id);
    if (tag.description !== null && tag.description !== undefined) {
      setTagDescription(tag.description);
      setValue("description", tag.description);
    } else {
      setTagDescription("");
      setValue("description", "");
    }
    document.getElementById("name")?.focus();
  };

  const onEmojiClick = (emoji: any) => {
    setShowEmojiPicker(false);
    toggleEmojiPicker();
    setSelectedEmojis(emoji.emoji);
  };

  const toggleEmojiPicker = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiDelete = (emoji: any) => {
    setSelectedEmojis("");
  };

  const onClose = () => {
    setShowCreateForm(false);
    handleClose();
  };

  const colorInput = tagColors?.data.tagColorResponseDTOList.map(
    (color: TagColor) => {
      const bgColor = color.bgHexCode;
      const isChecked = color.orderId == submissionTagColor ? true : false;
      const labelStyle = {
        background: bgColor,
        borderColor: bgColor,
        border: "2px solid transparent",
      };
      if (isChecked) {
        labelStyle.borderColor = "black";
        labelStyle.border = "2px solid";
      }
      return (
        <div className="color-input-check" key={color.orderId}>
          <label tabIndex={0} style={labelStyle}>
            <input
              type="radio"
              // name="colorId"
              value={color.guid}
              checked={isChecked}
              // onChange={() => setSubmissionTagColor(color.orderId)}
              {...register("colorId")}
            />
          </label>
        </div>
      );
    }
  );

  return (
    <Offcanvas backdrop="static" placement="end" show={show} onHide={onClose}>
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Organization Tags</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <InputGroup>
          <Form.Control
            className="border-end-0"
            placeholder="Search Application Tags"
          />
          <InputGroup.Text
            className={`${styles.search__icon} border-start-0 bg-body`}
          >
            <i className="bi bi-search"></i>
          </InputGroup.Text>
        </InputGroup>

        <div className={`${styles.tag__container} border my-3`}>
          {tagList?.map((tag) => {
            return (
              <div key={tag.id} className="mx-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div
                    className={`${styles.tag__wrapper} d-flex align-items-center mt-2`}
                    style={{ backgroundColor: tag.bgColor }}
                  >
                    <div>{tag.emoji}</div>
                    <div>
                      <div className={styles.tag__name}>{tag.name}</div>
                    </div>
                  </div>
                  <div
                    className={styles.edit__btn}
                    onClick={() => showEditForm(tag)}
                  >
                    <i className="bi bi-pencil"></i>
                  </div>
                </div>
                <div className={styles.tag__desc}>{tag.description}</div>
              </div>
            );
          })}
        </div>

        <div className="d-flex justify-content-end">
          {isEdit || (showCreateButton && !showCreateForm) ? (
            <Button
              variant=""
              className={`${styles.new__tag__btn} ${nunito.className}`}
              onClick={handleCreateTag}
            >
              <i className="bi bi-plus pe-1"></i>
              <span>New Tag</span>
            </Button>
          ) : (
            ""
          )}
        </div>

        {showCreateForm && (
          <div className="p-2 my-3 border">
            <div className="d-flex justify-content-between align-items-center">
              <div className={styles.create__title}>
                <span>{isEdit ? "Edit" : "Create"} Organization Tag</span>
              </div>
              {isEdit && (
                <Button
                  variant="link-danger"
                  className={styles.delete__tag__btn}
                  onClick={handleShowDelete}
                >
                  <span>
                    <i className="bi bi-trash-fill pe-2"></i>
                    Delete Tag
                  </span>
                </Button>
              )}
            </div>
            <div className="p-2">
              <Form.Group className="mb-3">
                <Form.Label
                  className={`${nunito.className} ${styles.form__label} required-field`}
                >
                  Organization Tag Name
                </Form.Label>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      placeholder="Enter tag name"
                      value={value}
                      onChange={(value) => {
                        if (value.target.value.length <= tagNameLength) {
                          setValue("name", value.target.value, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true,
                          });
                          onChange(value);
                          setTagName(value.target.value);
                        }
                      }}
                    ></Form.Control>
                  )}
                />
                <Form.Text className={styles.form__text}>
                  {tagNameLength - tagName?.length} Characters Remaining
                </Form.Text>
                <Form.Text className="text-danger">
                  {errors.name?.message}
                </Form.Text>
              </Form.Group>
              <Form.Label className={styles.form__label}>Emoji</Form.Label>
              {!selectedEmojis && (
                <div
                  className={`${styles.emoji__btn} mb-3`}
                  onClick={toggleEmojiPicker}
                >
                  <i className="bi bi-emoji-smile"></i>
                </div>
              )}

              {showEmojiPicker && (
                <div className="w-100 mb-3">
                  <Picker
                    width={360}
                    onEmojiClick={onEmojiClick}
                    autoFocusSearch={false}
                    emojiStyle={EmojiStyle.NATIVE}
                  />
                </div>
              )}
              {selectedEmojis && (
                <div className="d-flex mb-3 align-items-center gap-3">
                  <div className={styles.emoji__btn}>{selectedEmojis}</div>
                  {selectedEmojis.trim() && (
                    <Button
                      variant="link"
                      className={styles.form__label}
                      onClick={() => handleEmojiDelete(selectedEmojis)}
                    >
                      Remove Emoji
                    </Button>
                  )}
                </div>
              )}
              <Form.Group className="mb-3">
                <Form.Label
                  className={`${nunito.className} ${styles.form__label}`}
                >
                  Tag Description
                </Form.Label>
                <Controller
                  control={control}
                  name="description"
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      placeholder="Enter an internal description"
                      value={value}
                      onChange={(value) => {
                        if (value.target.value.length <= tagDescriptionLength) {
                          setValue("description", value.target.value, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true,
                          });
                          onChange(value);
                          setTagDescription(value.target.value);
                        }
                      }}
                    ></Form.Control>
                  )}
                />
                <Form.Text className={styles.form__text}>
                  {tagDescriptionLength -
                    (tagDescription ? tagDescription.length : 0)}{" "}
                  Characters Remaining
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label
                  className={`${nunito.className} ${styles.form__label} mb-2`}
                >
                  Tag Color
                </Form.Label>
                <div className={styles.color__container}>{colorInput}</div>
              </Form.Group>
              <div className="d-flex justify-content-end gap-3">
                <Button
                  variant="outline-primary"
                  className={styles.cancel__btn}
                  onClick={() => handleShow(false)}
                >
                  <span>Cancel</span>
                </Button>
                <Button
                  onClick={handleSubmit(onSubmit)}
                  variant="primary"
                  className={styles.save__tag__btn}
                >
                  <span>Save Tag</span>
                </Button>
              </div>
            </div>
          </div>
        )}
        {/* <ConfirmDeletion
          show={showDelete}
          handleClose={handleCloseDelete}
          handleDelete={deleteNote}
          deleteArgs={deleteArgs}
          isLoading={isNoteDeleting}
          isSuccess={isNoteDeleted}
          item="note"
          title="Internal Note"
          message="Note Deleted"
        /> */}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default ManageTagsOffcanvas;
