import React, { useState, useEffect, use } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadImage } from '../api/gallery_Services';

export default function GalleryUpload({ onUpload }) {
    const [image, setImage] = useState();
    const [caption, setCaption] = useState("");
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        e.target.name === "image" ? setImage(e.target.files[0]) : setCaption(e.target.value)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("uploading image:");
            await uploadImage({...form, uploadedBy: localStorage.getItem("userId")})
        } catch (error) {
            setMessage(error.message || "upload failed");
        }
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input 
            name="image"
            label="Upload Image"
            placeholder='choose file'
            type="file"
            onChange={handleChange}
            className="font-medium text-primary transition-all duration-200 hover:underline border-2 m-5 p-2"
            />
            <input 
            name='caption'
            label='Caption'
            placeholder='caption'
            type="text" 
            value={caption}
            onChange={handleChange}
            className="font-medium text-primary transition-all duration-200 hover:underline border-2 m-5 p-2"
            />
            <button 
            type="submit"
            className='border-2 m-5 p-2'
            >upload</button>
        </form>
        </>
    )
}