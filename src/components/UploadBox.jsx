import { useState, useRef } from "react";

function UploadBox({ onImageSelected }) {
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    if (onImageSelected) onImageSelected(file);
  };

  const handleChange = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const removeImage = (e) => {
    e.stopPropagation();
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
    if (onImageSelected) onImageSelected(null);
  };

  return (
    <div
      className={`upload-zone${dragging ? " dragover" : ""}`}
      onClick={() => !preview && inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleChange}
      />

      {!preview ? (
        <>
          <div className="upload-icon">🖼️</div>
          <h3>Drag & drop your image here</h3>
          <p>or <span className="browse">browse to upload</span></p>
          <p style={{ marginTop: 10, fontSize: 12 }}>Supports JPG, PNG, WEBP — max 10MB</p>
        </>
      ) : (
        <div className="preview-container" onClick={(e) => e.stopPropagation()}>
          <img src={preview} className="preview-img-upload" alt="Preview" />
          <button className="remove-img" onClick={removeImage}>✕</button>
        </div>
      )}
    </div>
  );
}

export default UploadBox;