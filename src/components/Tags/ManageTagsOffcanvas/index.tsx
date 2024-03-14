import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import Picker, { EmojiStyle } from "emoji-picker-react";
import { nunito } from "@/app/fonts";
import ConfirmDeletion from "../../common/ConfirmDeletion";
import {
  useAddTagMutation,
  useDeleteTagMutation,
  useGetAllTagsQuery,
  useGetTagColorsQuery,
  useGetTagQuery,
  useUpdateTagMutation,
} from "@/store/features/api/apiSlice";
import { z } from "zod";
import { TagSchema } from "@/schema/TagSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tag, TagColor } from "@/types/tag";
import TagComponent from "../TagComponent";
import ToastNotification from "@/components/common/ToastNotification";

type TagSchema = z.infer<typeof TagSchema>;

type PropType = {
  show: boolean;
  handleClose: any;
  handleShow: any;
};

const ManageTagsOffcanvas = ({ show, handleClose, handleShow }: PropType) => {
  const { data: tags } = useGetAllTagsQuery([]);
  const { data: tagColors } = useGetTagColorsQuery([]);
  const [addTag, { isLoading: isAdding, isSuccess: isAdded }] =
    useAddTagMutation();
  const [deleteTag, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteTagMutation();

  const tagNameLength = 30;
  const tagDescriptionLength = 50;
  const defaultTagColor = "Orgxyz890j19";
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [tagID, setTagID] = useState("");
  const [tagName, setTagName] = useState("");
  const [tagDescription, setTagDescription] = useState("");
  const [selectedEmojis, setSelectedEmojis] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [submissionTagColor, setSubmissionTagColor] = useState(defaultTagColor);
  const [isEdit, setIsEdit] = useState(false);
  const [showCreateButton, setShowCreateButton] = useState(true);
  const [availableTagList, setAvailableTagList] = useState([]);
  const [deleteArgs, setDeleteArgs] = useState({});
  const [showDelete, setShowDelete] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (tagId: string) => {
    setDeleteArgs({ tagId });
    setShowDelete(true);
  };

  const [skip, setSkip] = useState(true)

  useEffect(() => {
    if (tagID) {
      setSkip(false)
    }
  }, [tagID])

  const { data: tag } = useGetTagQuery(tagID, { skip: skip });
  const [updateTag, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateTagMutation();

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

  const onSubmit: SubmitHandler<TagSchema> = async (data) => {
    try {
      const tag = {
        name: data?.name,
        description: data?.description,
        emoji: selectedEmojis,
        colorId: submissionTagColor,
      };
      if (isEdit) {
        const response = await updateTag({ ...tag, guid: tagID }).unwrap();
        if (response) {
          reset();
          setTagName("");
          setTagDescription("");
          setSelectedEmojis("");
          setSubmissionTagColor(defaultTagColor);
          setIsEdit(false);
          setTagID("");
          setShowCreateForm(false);
        }
      } else {
        const response = await addTag(tag).unwrap();
        if (response) {
          reset();
          setTagName("");
          setTagDescription("");
          setSelectedEmojis("");
          setSubmissionTagColor(defaultTagColor);
        }
      }
      toggleShowToast();
    } catch (error) {
      toggleShowToast();
      console.log(error);
    }
  };

  useEffect(() => {
    if (tags) {
      setAvailableTagList(tags?.data.tags);
    }
  }, [tags]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setAvailableTagList(tags?.data.tags);
    const result = tags?.data.tags.filter((tag: Tag) =>
      tag.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setAvailableTagList(result);
  };

  const handleCreateTag = () => {
    reset();
    setValue("name", "");
    setValue("description", "");
    setTagID("");
    setIsEdit(false);
    setShowCreateForm(true);
    setTagName("");
    setSubmissionTagColor(defaultTagColor);
    setSelectedEmojis("");
    setTagID("");
    setTagDescription("");
  };

  const showEditForm = (tag: Tag) => {
    reset();
    setShowCreateForm(true);
    setIsEdit(true);
    setTagDescription("");
    setTagName(tag.name);
    setValue("name", tag.name);
    setSubmissionTagColor(tag.tagColor.guid);
    setSelectedEmojis(tag.tagEmoji);
    setTagID(tag.guid);
    if (tag.description !== null && tag.description !== undefined) {
      setTagDescription(tag.description);
      setValue("description", tag.description);
    } else {
      setTagDescription("");
      setValue("description", "");
    }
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
    reset();
    setTagID("");
    setIsEdit(false);
    setShowCreateForm(false);
    setTagName("");
    setSubmissionTagColor(defaultTagColor);
    setSelectedEmojis("");
    setTagID("");
    setTagDescription("");
    handleClose();
  };

  useEffect(() => {
    if (isDeleted) {
      reset();
      setTagName("");
      setTagDescription("");
      setSelectedEmojis("");
      setSubmissionTagColor(defaultTagColor);
      setIsEdit(false);
      setTagID("");
      setShowCreateForm(false);
    }
  }, [isDeleted, reset]);

  const colorInput = tagColors?.data.tagColorResponseDTOList.map(
    (color: TagColor) => {
      const bgColor = color.bgHexCode;
      const isChecked = color.guid == submissionTagColor ? true : false;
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
          <label onKeyUp={(e) => {
            if (e && e.key == 'Enter') {
              setSubmissionTagColor(color.guid)
            }
          }} tabIndex={0} style={labelStyle} aria-label="Select tag color">
            <Controller
              control={control}
              name="colorId"
              render={({ field: { value } }) => (
                <Form.Check
                  type="radio"
                  value={value}
                  checked={isChecked}
                  onChange={() => setSubmissionTagColor(color.guid)}
                />
              )}
            />
          </label>
        </div >
      );
    }
  );

  return (
    <Offcanvas backdrop="static" placement="end" show={show} onHide={onClose}>
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Organization Tags</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <div className="d-flex justify-content-center">
          <Form.Group className="position-relative w-100 mb-1">
            <Form.Control
              placeholder="Search Organization Tags"
              onChange={handleSearchChange}
            />
            <div className={styles.search__icon}>
              <i className="bi bi-search"></i>
            </div>
          </Form.Group>
        </div>

        {availableTagList?.length > 0 ? (
          <div className={`${styles.tag__container} border my-3 py-2`}>
            {availableTagList?.map((tag: Tag) => {
              return (
                <div key={tag.guid} className="mx-2">
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <TagComponent
                      name={tag.name}
                      emoji={tag.tagEmoji}
                      bgHexCode={tag.tagColor.bgHexCode}
                      fontHexCode={tag.tagColor.fontHexCode}
                    />
                    <Button
                      variant="link"
                      tabIndex={0}
                      className={styles.edit__btn}
                      onClick={() => showEditForm(tag)}
                    >
                      <span aria-hidden="true" className="bi bi-pencil"></span>
                    </Button>
                  </div>
                  <div className={styles.tag__desc}>{tag.description}</div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center pt-4">
            <span>No tags available</span>
          </div>
        )}

        <div className="d-flex justify-content-end">
          {/* {showCreateForm ? (
            <Button
              variant="link"
              className={`${styles.new__tag__btn} ${nunito.className}`}
              onClick={handleCreateTag}
            >
              <span>Associate Tag</span>
            </Button>
          ) : (
            <div></div>
          )} */}
          {isEdit || (showCreateButton && !showCreateForm) ? (
            <Button
              variant="link"
              className={`${styles.new__tag__btn} ${nunito.className}`}
              onClick={handleCreateTag}
            >
              <i className="bi bi-plus pe-1"></i>
              <span>New Tag</span>
            </Button>
          ) : (
            <Button
              variant="link"
              className={`${styles.new__tag__btn} ${nunito.className}`}
              onClick={() => setShowCreateForm(false)}
            >
              <span>Close</span>
            </Button>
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
                  tabIndex={0}
                  variant="link"
                  className={`${styles.delete__tag__btn} text-decoration-none`}
                  onClick={() => handleShowDelete(tagID)}
                >
                  <span>
                    <span aria-hidden="true" className="bi bi-trash-fill pe-2"></span>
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
                {!errors.name?.message && (
                  <Form.Text aria-live="assertive" className={styles.form__text}>
                    {tagNameLength - tagName?.length} Characters Remaining
                  </Form.Text>
                )}
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.name?.message}
                </Form.Text>
              </Form.Group>
              <Form.Label className={styles.form__label}>Emoji</Form.Label>
              {!selectedEmojis && (
                <Button
                  aria-label="Emoji"
                  variant="link"
                  className={`${styles.emoji__btn} mb-3`}
                  onClick={toggleEmojiPicker}
                >
                  <i className="bi bi-emoji-smile"></i>
                </Button>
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
                <Form.Text aria-live="assertive" className={styles.form__text}>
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
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.colorId?.message}
                </Form.Text>
              </Form.Group>
              <div className="d-flex justify-content-end gap-3">
                <Button
                  variant="outline-primary"
                  className={styles.cancel__btn}
                  onClick={onClose}
                >
                  <span>Cancel</span>
                </Button>
                <Button
                  onClick={handleSubmit(onSubmit)}
                  variant="primary"
                  disabled={isAdding || isUpdating}
                  className={styles.save__tag__btn}
                >
                  {isAdding || isUpdating ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                      />
                      <span className="ps-2">{"Saving..."}</span>
                    </>
                  ) : (
                    <span>{"Save Tag"}</span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Organization Tags"
          message={
            isAdded || isUpdated
              ? isAdded
                ? "Tag Added"
                : "Changes Saved"
              : "Error Adding"
          }
          type={isAdded || isUpdated ? "success" : "danger"}
        />
        <ConfirmDeletion
          show={showDelete}
          handleClose={handleCloseDelete}
          handleDelete={deleteTag}
          deleteArgs={deleteArgs}
          isLoading={isDeleting}
          isSuccess={isDeleted}
          item="tag"
          title="Organization Tags"
          message="Tag Deleted"
          type="Tag"
        />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default ManageTagsOffcanvas;
