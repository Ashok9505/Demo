import React, { useState } from "react";
import axios from "axios";
import '../Components/ImageUpload.css';

function ImageUpload() {
    const [file, setFile] = useState(null);
    const [imageId, setImageId] = useState(null);

    const handleUpload = async () => {
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post("http://localhost:8086/auth/uploadIamge", formData);
            const id = response.data.match(/\d+/)[0]; // Extract ID from response
            setImageId(id);
        } catch (error) {
            console.error("Upload failed", error);
        }
    };

    return (
    <div className="upload-container">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload}>Upload</button>

        {imageId && (
            <div>
                <h3>Uploaded Image:</h3>
                <img
                    src={`http://localhost:8086/auth/getImage/${imageId}`}
                    alt="Uploaded"
                />
            </div>
        )}
    </div>
    );
}

export default ImageUpload;