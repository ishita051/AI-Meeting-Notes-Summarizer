import React from 'react';

const FileUpload = ({ onFileLoad }) => {
  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      onFileLoad(e.target.result);
    };
    reader.readAsText(file);
  };

  return (
    <div className="form-group">
      <label>Upload File (Optional)</label>
      <div className="file-upload">
        <input
          type="file"
          accept=".txt"
          onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
          style={{ display: 'none' }}
          id="file-input"
        />
        <label htmlFor="file-input" style={{ cursor: 'pointer' }}>
          Click to upload a text file (.txt)
        </label>
      </div>
    </div>
  );
};

export default FileUpload;