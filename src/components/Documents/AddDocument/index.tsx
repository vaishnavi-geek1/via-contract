import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import { on } from "events";
import { NoteSchema } from "@/schema/NoteSchema";
import FilesUpload from "@/components/FilesUpload";
import Image from "next/image";
import { useLazyGetConDocumentsQuery, useUploadConDocumentsMutation } from "@/store/features/api/apiSlice";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractId: string;
};

type NoteSchema = z.infer<typeof NoteSchema>;

const AddDocument = ({ show, handleClose , contractId }: PropType) => {
  const [file, setFile] = useState<File | null>(null);
  const [documentList, setDocumentList] = useState<string | any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadConDocuments, { isLoading, isSuccess }] = useUploadConDocumentsMutation();
  const [ getPrimaryContracts ] = useLazyGetConDocumentsQuery();
  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
    reset,
    setValue,
  } = useForm<NoteSchema>({
    resolver: zodResolver(NoteSchema),
  });

  
  useEffect(() => {
    const fetchData = async () => {
        if (documentList) {
          const { data: documents } = await getPrimaryContracts(contractId).unwrap();
        }
    };
    fetchData();
}, [documentList]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const uploadDocuments = async () => {
    let uploadData:any = file
    let formData = new FormData();
    formData.append("multipartFile ", uploadData);
    
    const response = await uploadConDocuments({
      formData,
      contractId,
    }).unwrap();
    if(response?.status === 'Success'){
      setDocumentList(response?.data)
      onCancel()
    }
  };

  const handleUpload = async(e:any) => {
    inputRef.current?.click();
  };

  const onCancel = () => {
    reset();
    handleClose();
  };

  return (
    <>
        <Offcanvas className={`${styles.documentModal}`} placement="end" show={show} onHide={onCancel} backdrop="static">
          <Offcanvas.Header className="border-bottom" closeButton>
            <Offcanvas.Title>Add Documents</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Form>
              <Form.Group className="mb-4">
                <div className="d-flex">
                  <Form.Label className={`${styles.label}`}>
                    <h5>Upload Documents</h5>
                    <h6>Select Your contract documents to add.</h6>
                  </Form.Label>
                </div>
                {/* <FilesUpload id={id} /> */}
                <>
                  <button
                      type="button"
                      onClick={handleUpload}
                      className={`bg-light border rounded w-100 ${styles.uploadButton}`}
                  >
                    <Image src="/icon-wrapper.png" fill alt="avatar" className={`uploadImg`} />
                    <div className="w-100">
                      <p className="mt-3">Click or drag files to this area to upload</p>
                      <h6 className={`${styles.fileuploadTxt}`}>Accepted File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg 
                        <p className={`${styles.fileuploadTxt} mt-1`}>Maximum file size 10MB.</p>
                      </h6>
                    </div>
                  </button>
                  
                  <div className="d-flex mt-2">
                    {file && (
                      <div className="border rounded p-3">
                        {file.name} 
                        <i className="bi bi-trash-fill px-2 pt-1"></i>
                      </div>
                    )}
                  </div>
                  <input
                      ref={inputRef}
                      onChange={handleFileChange}
                      className="d-none"
                      type="file"
                  />
                </>
              </Form.Group>
            </Form>
            <div className="d-flex align-items-center gap-3 justify-content-end">
              <Button variant="outline-primary" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={uploadDocuments}
              >
                Add Documents
              </Button>
            </div>
          </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default AddDocument;
