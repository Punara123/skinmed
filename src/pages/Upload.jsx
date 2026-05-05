import { useState } from "react";

function UploadBox() {
  const [img, setImg] = useState(null);

  return (
    <div className="upload-box">
      <h2>Upload Skin Image</h2>
      <p>AI will analyze and detect possible conditions</p>

      <input
        type="file"
        onChange={(e) =>
          setImg(URL.createObjectURL(e.target.files[0]))
        }
      />

      {img && <img src={img} style={{ width: "100%", marginTop: 20 }} />}

      <button className="btn">Analyze Image</button>
    </div>
  );
}

export default UploadBox;