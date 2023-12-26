"use client";
import Image from 'next/image';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import styles from "./styles.module.css";

const FileUpload = () => {
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const { getRootProps, getInputProps } = useDropzone({
        onDrop: (acceptedFiles:any) => {
            console.log(acceptedFiles,'acceptedFiles')
        setUploadedFiles(acceptedFiles);
        // Call your backend API endpoint to upload files
        },
    });
    return (
        <div {...getRootProps()}>
        <input 
            {...getInputProps()} 
        />
        <p>Drag and drop files here or click to browse.</p>
        {/* <ul>
            {uploadedFiles.map((file) => (
                <li key={file.name}>{file.name}</li>
            ))}
        </ul> */}

        <>
            {/* <button
                type="button"
                onClick={handleUpload}
                className={`bg-light border rounded w-100 ${styles.uploadButton}`}
            > */}
                <Image src="/icon-wrapper.png" fill alt="avatar" className={`uploadImg`} />
                    <div className="w-100">
                        <p className="mt-3">Click or drag files to this area to upload</p>
                        <h6 className={`${styles.fileuploadTxt}`}>Accepted File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg 
                        <p className={`${styles.fileuploadTxt} mt-1`}>Maximum file size 10MB.</p>
                        </h6>
                    </div>
                {/* </button> */}
                  
                {/* <div className="d-flex mt-2 flex-wrap">
                    {fileArr?.map((item:any,i:any) => {
                      return <div className="border rounded p-3 my-1 mx-1" key={i}>
                        {item} 
                        <i className={`bi bi-trash-fill px-2 pt-1 ${styles.deleteIcon}`} onClick={() => onDelete(item,i)}></i>
                      </div>
                    })}
                </div> */}
                {/* <input
                    ref={inputRef}
                    onChange={handleFileChange}
                    className="d-none"
                    type="file"
                    accept="image/*,.doc, .docx, .pdf, .xls, .xlsx, .csv"
                    multiple
                />
                <p className={`${styles.error}`}>{uploadErr}</p> */}
            </>
        </div>
    );
};

export default FileUpload;
