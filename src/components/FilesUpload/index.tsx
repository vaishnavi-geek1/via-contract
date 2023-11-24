"use client";

import { useRef, useState } from "react";

const FilesUpload = () => {
    const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleUpload = () => {
        inputRef.current?.click();
    };
    const handleDisplayFileDetails = () => {
        inputRef.current?.files &&
        setUploadedFileName(inputRef.current.files[0].name);
    };
    return (
        <div>
            <div className="border rounded bg-light">
                <label className="mx-3">Choose file:</label>
            </div>
            <input
                ref={inputRef}
                onChange={handleDisplayFileDetails}
                className="d-none"
                type="file"
            />
            <button
                onClick={handleUpload}
                className={`btn btn-outline-${
                uploadedFileName ? "success" : "primary"
                }`}
            >
                {uploadedFileName ? uploadedFileName : "Upload"}
            </button>
        </div>
    );
};

export default FilesUpload;
