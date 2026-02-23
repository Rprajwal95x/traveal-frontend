import React, { useState } from "react";

export default function Gallery() {
  const [images, setImages] = useState([
    {
      id: 1,
      title: "Bali",
      img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b"
    },
    {
      id: 2,
      title: "Paris",
      img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    },
    {
      id: 3,
      title: "Maldives",
      img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
    },
    {
      id: 4,
      title: "Dubai",
      img: "https://images.pexels.com/photos/21014/pexels-photo.jpg"
    }
  ]);

  const [selectedImg, setSelectedImg] = useState(null);
  const [title, setTitle] = useState("");

  // 📤 Upload Handler
  const handleUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const imageURL = URL.createObjectURL(file);

  const newImage = {
    id: Date.now(),
    title: title || "My Travel Photo",
    img: imageURL
  };

  setImages((prev) => [newImage, ...prev]);
  setTitle("");

  // ✅ IMPORTANT FIX
  e.target.value = "";
};

  return (
    <div className="gallery-page">
      <h1>📸 Travel Gallery</h1>

      {/* ===== UPLOAD SECTION ===== */}
      <div className="upload-box">
        <input
          type="text"
          placeholder="Enter place name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="upload-btn">
          📤 Upload Photo
          <input type="file" accept="image/*" onChange={handleUpload} hidden />
        </label>
      </div>

      {/* ===== GALLERY GRID ===== */}
      <div className="gallery-grid">
        {images.map((item) => (
          <div
            key={item.id}
            className="gallery-card"
            onClick={() => setSelectedImg(item)}
          >
            <img src={item.img} alt={item.title} />
            <div className="overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* ===== MODAL ===== */}
      {selectedImg && (
        <div className="gallery-modal" onClick={() => setSelectedImg(null)}>
          <span className="close">&times;</span>
          <img src={selectedImg.img} alt={selectedImg.title} />
          <h2>{selectedImg.title}</h2>
        </div>
      )}
    </div>
  );
}
