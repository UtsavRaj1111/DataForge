import API from "../services/api";

export default function ActionBar({ datasetId, refreshData }) {
  const removeNulls = async () => {
    await API.post("/clean/remove-null", { dataset_id: datasetId });
    refreshData();
  };

  const removeDuplicates = async () => {
    await API.post("/clean/remove-duplicates", { dataset_id: datasetId });
    refreshData();
  };

  return (
    <div className="topbar">
      <button onClick={removeNulls}>Remove Nulls</button>
      <button onClick={removeDuplicates}>Remove Duplicates</button>
    </div>
  );
}