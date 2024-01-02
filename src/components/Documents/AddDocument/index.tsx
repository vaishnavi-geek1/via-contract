import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { on } from "events";
import { NoteSchema } from "@/schema/NoteSchema";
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

  const handleFilesChange = (files: File[]) => {
    setUploadErr('')
    for (let i = 0; i < files.length; i++) {
      let checkFileSize = (files[i].size / 1024) / 1024
      if(checkFileSize <= 10 && files[i].type !='text/plain' && files[i].type !='application/rtf' 
        && files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation' && 
        files[i].type != 'application/vnd.oasis.opendocument.text' &&
        files[i].type != 'application/vnd.ms-powerpoint' &&
        files[i].type != 'audio/mpeg' && files[i].type != 'audio/mp3' && files[i].type != 'audio/wav' &&
        files[i].type != 'video/mp4' && files[i].type != 'video/webm' && files[i].type != 'application/octet-stream'
      ){
        uploadFileArr.push(files[i])
      }else{
        if(checkFileSize <= 10 && (files[i].type != 'text/plain' || files[i].type !='application/rtf' || 
        files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation' || 
        files[i].type != 'application/vnd.oasis.opendocument.text' ||
        files[i].type != 'application/vnd.ms-powerpoint' ||
        files[i].type != 'audio/mpeg' || files[i].type != 'audio/mp3' || files[i].type != 'audio/wav' || 
        files[i].type != 'video/mp4' || files[i].type != 'video/webm' || files[i].type != 'application/octet-stream')
      ){
          setUploadErr('The file you choose is not valid, kindly choose File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg')
        }else{
          setUploadErr('File size is greater than maximum limit')
        }
      }
    }
    setUploadFileArr(uploadFileArr)
  };

  const uploadDocuments = async () => {
    let uploadData:any = uploadFileArr    
    let formData = new FormData();
    uploadData.forEach((file:any, i:any) => {
      formData.append(`document`, file, file.name);
    });

    try{
      if(!uploadFileArr?.length){
        setUploadErr('Upload atleast one document')
      }
      if(uploadFileArr?.length){
        setUploadErr('')
        const response = await uploadConDocuments({
          formData,
          contractId,
        }).unwrap();
        if(response?.status === 'Success'){
          setDocumentList(response?.data)
          toggleShowToast();
          onCancel()
        }
      }
      
    }catch(error){
      toggleShowToast();
    }
    
  };

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onCancel = () => {
    reset();
    setUploadFileArr([])
    handleClose();
    setUploadErr('')
  };

  const onDelete = (item:any) => {
    setUploadFileArr([...uploadFileArr.filter((data:any) => data?.name !== item?.name)])
    setUploadErr('')
  }

  return (
    <>
        <Offcanvas className={`${styles.documentModal}`} placement="end" show={show} onHide={onCancel} backdrop="static">
          <Offcanvas.Header className="border-bottom" closeButton>
            <Offcanvas.Title>Add Documents</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Form>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label className={`${styles.label}`}>
                    <h5>Upload Documents</h5>
                    <h6>Select Your contract documents to add.</h6>
                  </Form.Label>
                </div>
                <FileUpload 
                  onFilesChange={handleFilesChange}
                  onFileDelete={(item:any) => onDelete(item)} 
                  error={uploadErr} 
                  filesList={uploadFileArr} 
                />
              </Form.Group>
            </Form>
            <div className="d-flex align-items-center gap-3 justify-content-end">
              <Button variant="outline-primary" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={uploadDocuments}
                disabled={isLoading}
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
