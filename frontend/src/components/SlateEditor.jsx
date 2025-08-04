// src/components/SlateEditor.jsx
import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';

export default function SlateEditor({ value, onChange }) {
  const [text, setText] = useState(value || '');
  const editorRef = useRef(null);

  useEffect(() => {
    if (value !== text) {
      setText(value || '');
    }
  }, [value, text]);

  const handleTextChange = (e) => {
    const newValue = e.target.value;
    setText(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const applyFormatting = (format) => {
    const textarea = editorRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);

    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        break;
      case 'underline':
        formattedText = `_${selectedText}_`;
        break;
      default:
        formattedText = selectedText;
    }

    const newText =
      textarea.value.substring(0, start) +
      formattedText +
      textarea.value.substring(end);
    setText(newText);
    if (onChange) {
      onChange(newText);
    }

    // Reset focus and selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + formattedText.length);
    }, 0);
  };
  return (
    <div className="border p-2 w-full">
      <div className="toolbar mb-2 flex gap-2">
        <button
          type="button"
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={(e) => {
            e.preventDefault();
            applyFormatting('bold');
          }}
        >
          B
        </button>
        <button
          type="button"
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={(e) => {
            e.preventDefault();
            applyFormatting('italic');
          }}
        >
          <i>I</i>
        </button>
        <button
          type="button"
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={(e) => {
            e.preventDefault();
            applyFormatting('underline');
          }}
        >
          <span className="underline">U</span>
        </button>
      </div>
      <textarea
        ref={editorRef}
        className="editor-content p-2 min-h-[150px] w-full border border-gray-300 rounded focus:outline-none focus:border-blue-500"
        value={text}
        onChange={handleTextChange}
        placeholder="Write here..."
        rows={6}
      />
    </div>
  );
}

SlateEditor.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
};

SlateEditor.defaultProps = {
  value: '',
  onChange: () => {},
};
