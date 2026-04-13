import API from "../services/api";

export default function FileUpload({ setData, setDatasetId }) {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setDatasetId(res.data.dataset_id);
      setData(res.data.preview);
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div className="upload">
      <input type="file" onChange={handleUpload} />
    </div>
  );
}