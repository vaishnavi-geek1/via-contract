import React, { useCallback, useState } from 'react';
import { useDropzone, FileWithPath } from 'react-dropzone';
import styles from "./styles.module.css";
import Image from 'next/image';
import { Form } from 'react-bootstrap';

interface FileUploadProps {
  onFilesChange: (files: FileWithPath[]) => void;
  onFileDelete: (files: FileWithPath[]) => void;
  error?: string;
  filesList: any;
  pageType?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesChange, onFileDelete, error, filesList,pageType }) => {
  const [files, setFiles] = useState<FileWithPath[]>([]);
  
  const allowedFileTypes:any = {
    'image/jpeg': [], 
    'image/png':[], 
    'application/pdf':[], 
    'application/msword':[], 
    'application/vnd.ms-excel':[]
  };

  const allowCsvFile:any = {
    'text/csv': [], 
  }

  const onDrop = useCallback((acceptedFiles: FileWithPath[]) => {
    setFiles(acceptedFiles);
    onFilesChange(acceptedFiles);
  }, [onFilesChange]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: pageType === 'bulkAdd' ? allowCsvFile : allowedFileTypes,
    multiple: pageType === 'bulkAdd' ? false : true
  });

  return (
    <div>
        <div {...getRootProps()} className={`bg-light border rounded w-100 ${styles.uploadButton}`}>
            <input {...getInputProps()} />
            <Image src="/icon-wrapper.png" fill alt="avatar" className={`uploadImg`} />
            <div className="w-100">
                <p className={`mt-3 ${styles.text}`}>Click or drag files to this area to upload</p>
                <h6 className={`${styles.fileuploadTxt}`}>
                  {pageType !== 'bulkAdd' ? 
                    "Accepted File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg "
                  : "Accepted File Types: .csv"}
                    <p className={`${styles.fileuploadTxt} mt-1`}>Maximum file size 10MB.</p>
                </h6>
            </div>
        </div>
        <div className="d-flex mt-2 flex-wrap">
            {filesList?.map((item:any,i:any) => {
                return <div className="border rounded p-3 my-1 mx-1" key={i}>
                    {item?.name} 
                    <i className={`bi bi-trash-fill px-2 pt-1 ${styles.deleteIcon}`} onClick={() => onFileDelete(item)}></i>
                </div>
            })}
        </div>
        <Form.Text aria-live="assertive" className={`${styles.error}`}>
          {error}
        </Form.Text>
    </div>
  );
};

export default FileUpload;