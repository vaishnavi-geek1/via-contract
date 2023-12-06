import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { Button, Form, InputGroup, Offcanvas } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { nunito } from "@/app/fonts";

type PropType = {
  show: boolean;
  handleClose: any;
};

const ManageTagsOffcanvas = ({ show, handleClose }: PropType) => {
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

  const {
    control,
    handleSubmit,
    formState,
    getValues,
    register,
    setValue,
    reset,
  } = useForm();

  return (
    <Offcanvas backdrop="static" show={show} onHide={handleClose}>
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
                  <div className={styles.edit__btn}>
                    <i className="bi bi-pencil"></i>
                  </div>
                </div>
                <div className={styles.tag__desc}>{tag.description}</div>
              </div>
            );
          })}
        </div>
        <div className="d-flex justify-content-end">
          <Button
            variant=""
            className={`${styles.new__tag__btn} ${nunito.className}`}
          >
            <i className="bi bi-plus pe-1"></i>
            <span>New Tag</span>
          </Button>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default ManageTagsOffcanvas;
