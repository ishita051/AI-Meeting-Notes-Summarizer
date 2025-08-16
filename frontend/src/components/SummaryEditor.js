import React from 'react';

const SummaryEditor = ({ summary, onSummaryChange }) => {
  return (
    <div className="form-group">
      <label>Generated Summary (Editable)</label>
      <textarea
        value={summary}
        onChange={(e) => onSummaryChange(e.target.value)}
        style={{ minHeight: '200px' }}
      />
    </div>
  );
};

export default SummaryEditor;