import React from "react";
import API from "../services/api";

const CleaningPanel = ({ datasetId, refreshData }) => {

  const removeNulls = async () => {
    await API.post("/clean/remove-null", { dataset_id: datasetId });
    refreshData();
  };

  const removeDuplicates = async () => {
    await API.post("/clean/remove-duplicates", { dataset_id: datasetId });
    refreshData();
  };

  return (
    <div style={{ margin: "20px" }}>
      <button onClick={removeNulls}>Remove Nulls</button>
      <button onClick={removeDuplicates}>Remove Duplicates</button>
    </div>
  );
};

export default CleaningPanel;