import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { on } from "events";
import { NoteSchema } from "@/schema/NoteSchema";
import Image from "next/image";
import ToastNotification from "@/components/common/ToastNotification";
import { useLazyGetConDocumentsQuery, useUploadConDocumentsMutation } from "@/store/features/api/apiSlice";
import FileUpload from "@/components/FileUpload";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractId: string;
};

type NoteSchema = z.infer<typeof NoteSchema>;

const AddDocument = ({ show, handleClose , contractId }: PropType) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileArr, setFileArr] = useState<string | any>([]);
  const [uploadErr, setUploadErr] = useState<string | any>('');
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([])
  const [documentList, setDocumentList] = useState<string | any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showToast, setShowToast] = useState(false);
  const [uploadConDocuments, { isLoading, isSuccess }] = useUploadConDocumentsMutation();
  const [ getPrimaryContracts ] = useLazyGetConDocumentsQuery();
  let valueRef:any = inputRef.current
  const {
    reset,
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
      const files = e.target.files;
      setFile(e.target.files[0]);
      setUploadErr('')
      for (let i = 0; i < files.length; i++) {
        let checkFileSize = (files[i].size / 1024) / 1024
        if(checkFileSize <= 10 && files[i].type !='text/plain' && files[i].type !='application/rtf' && files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation'){
          fileArr.push(files[i].name)
          uploadFileArr.push(e.target.files[i])
        }else{
          if(files[i].type !='text/plain' || files[i].type !='application/rtf' || files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation'){
            setUploadErr('The file you choose is not valid, kindly choose File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg')
          }else{
            setUploadErr('File size is greater than maximum limit')
          }
        }
      }
      setFileArr(fileArr)
      setUploadFileArr(uploadFileArr)
    }
  };

  const uploadDocuments = async () => {
    let uploadData:any = uploadFileArr    
    let formData = new FormData();
    uploadData.forEach((file:any, i:any) => {
      formData.append(`document`, file, file.name);
    });
    try{
      const response = await uploadConDocuments({
        formData,
        contractId,
      }).unwrap();
      if(response?.status === 'Success'){
        setDocumentList(response?.data)
        toggleShowToast();
        onCancel()
      }
    }catch(error){
      toggleShowToast();
    }
    
  };

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const handleUpload = async(e:any) => {
    inputRef.current?.click();
  };

  const onDelete = (item:any,i:any) => {
    setFileArr([...fileArr.filter((data:any) => data !== item)]);
    setUploadFileArr([...uploadFileArr.filter((data:any) => data?.name !== item)])
    handleReset();
  }

  const handleReset = () => {
    valueRef.value = null
    setUploadErr('')
  };

  const onCancel = () => {
    reset();
    setFileArr([])
    setUploadFileArr([])
    handleClose();
    setUploadErr('')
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
                {/* <>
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
                  
                  <div className="d-flex mt-2 flex-wrap">
                    {fileArr?.map((item:any,i:any) => {
                      return <div className="border rounded p-3 my-1 mx-1" key={i}>
                        {item} 
                        <i className={`bi bi-trash-fill px-2 pt-1 ${styles.deleteIcon}`} onClick={() => onDelete(item,i)}></i>
                      </div>
                    })}
                  </div>
                  <input
                    ref={inputRef}
                    onChange={handleFileChange}
                    className="d-none"
                    type="file"
                    accept="image/*,.doc, .docx, .pdf, .xls, .xlsx, .csv"
                    multiple
                  />
                  <p className={`${styles.error}`}>{uploadErr}</p>
                </> */}

                <FileUpload />
              </Form.Group>
            </Form>
            <div className="d-flex align-items-center gap-3 justify-content-end">
              <Button variant="outline-primary" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={uploadDocuments}
                disabled={isLoading || !fileArr?.length}
              >
                {isLoading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span className="ps-2">Add Documents</span>
                  </>
                ): (
                  <span>Add Documents</span>
                )}
              </Button>
            </div>
          </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Documents"
        message={isSuccess ? "Contract document uploaded" : "Error Creating"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default AddDocument;
