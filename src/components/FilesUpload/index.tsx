"use client";

import { useRef, useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import { useUploadConDocumentsMutation } from "@/store/features/api/apiSlice";

const FilesUpload = (id:any) => {
    let contractId = id?.id
    const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
    const [uploadConDocuments, { isLoading, isSuccess }] = useUploadConDocumentsMutation();
    const inputRef = useRef<HTMLInputElement>(null);
    const handleUpload = async(e:any) => {
        inputRef.current?.click();
    };
    const handleDisplayFileDetails = async(e:any) => {
        let formData = new FormData();
        formData.append("multipartFile ", e.target.files[0]);
        inputRef.current?.files &&
        setUploadedFileName(inputRef.current.files[0].name);

        const response = await uploadConDocuments({
            formData,
            contractId,
          }).unwrap();
        console.log(response,'response')
    };

    return (
        <div>
            <>
                <button
                    onClick={handleUpload}
                    className={`bg-light border rounded w-100 ${styles.uploadButton}`}
                  
                >
                    <Image src="/icon-wrapper.png" fill alt="avatar" className={`${styles.uploadImg}`} />
                    <div className="w-100">
                        <p className="mt-3">Click or drag files to this area to upload</p>
                        <h6 className={`${styles.fileuploadTxt}`}>Accepted File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg 
                            <p className={`${styles.fileuploadTxt} mt-1`}>Maximum file size 10MB.</p>
                        </h6>
                    
                    </div>
                </button>

                <p>
                    {uploadedFileName && 
                        <>
                            {uploadedFileName} 
                            <i className="bi bi-x-circle-fill px-2 pt-1"></i>
                        </>
}  
                </p>
            </>
            <input
                ref={inputRef}
                onChange={handleDisplayFileDetails}
                className="d-none"
                type="file"
                multiple
            />
        </div>
    );
};

export default FilesUpload;
