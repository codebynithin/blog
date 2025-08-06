import React, { useState, useRef, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { Bold, Italic, Underline } from 'lucide-react';
import MarkdownIt from 'markdown-it';

export default function SlateEditor({ value, onChange }) {
  const [text, setText] = useState(value || '');
  const editorRef = useRef(null);

  // Initialize markdown-it parser
  const md = useMemo(() => new MarkdownIt(), []);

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
      case 'bold': {
        if (selectedText.startsWith('**') && selectedText.endsWith('**')) {
          formattedText = selectedText.substring(2, selectedText.length - 2);
        } else {
          formattedText = `**${selectedText}**`;
        }

        break;
      }

      case 'italic': {
        if (selectedText.startsWith('*') && selectedText.endsWith('*')) {
          formattedText = selectedText.substring(1, selectedText.length - 1);
        } else {
          formattedText = `*${selectedText}*`;
        }

        break;
      }

      case 'underline': {
        if (
          selectedText.startsWith('<ins>') &&
          selectedText.endsWith('</ins>')
        ) {
          formattedText = selectedText.substring(5, selectedText.length - 6);
        } else {
          formattedText = `<ins>${selectedText}</ins>`;
        }

        break;
      }

      default: {
        formattedText = selectedText;
      }
    }

    const newText = `${textarea.value.substring(
      0,
      start,
    )}${formattedText}${textarea.value.substring(end)}`;

    setText(newText);

    if (onChange) {
      onChange(newText);
    }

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
          <Bold />
        </button>
        <button
          type="button"
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={(e) => {
            e.preventDefault();
            applyFormatting('italic');
          }}
        >
          <Italic />
        </button>
        <button
          type="button"
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          onClick={(e) => {
            e.preventDefault();
            applyFormatting('underline');
          }}
        >
          <Underline />
        </button>
      </div>
      <textarea
        ref={editorRef}
        className="editor-content p-2 min-h-[240px] w-full border border-gray-300 rounded focus:outline-none focus:border-gray-800"
        value={text}
        onChange={handleTextChange}
        placeholder="Write here..."
        rows={6}
      />

      <div className="preview mt-2">
        <h3 className="text-sm font-medium mb-1">Preview</h3>
        <div
          className="preview-content min-h-[240px] p-2 border border-gray-300 rounded prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: md.render(text) }}
        />
      </div>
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
