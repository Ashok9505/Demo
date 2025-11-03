import React, { useState } from "react";
import axios from "axios";
import "../Components/GetImageById.css"; 

function GetImageById() {
    const [imageId, setImageId] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [error, setError] = useState("");

    const handleFetchImage = async () => {
        if (!imageId.trim()) {
            setError("Please enter an image ID.");
            setImageUrl("");
            return;
        }

        try {
            const response = await axios.get(`http://localhost:8086/auth/getImage/${imageId}`, {
                responseType: "blob"
            });

         

            const url = URL.createObjectURL(response.data);
            setImageUrl(url);
            setError("");
        } catch (err) {
            setError("Image not found or invalid ID.");
            setImageUrl("");
        }
    };

    return (
        <div className="get-image-container">
            <h2>Get Image by ID</h2>
            <input
                type="text"
                placeholder="Enter image ID"
                value={imageId}
                onChange={(e) => setImageId(e.target.value)}
            />
            <button onClick={handleFetchImage}>Fetch Image</button>

            {error && <p className="error-message">{error}</p>}

            {imageUrl && (
                <div className="image-display">
                    <h3>Fetched Image:</h3>
                    <img src={imageUrl} alt="Fetched" />
                </div>
            )}
        </div>
    );
}

export default GetImageById;
