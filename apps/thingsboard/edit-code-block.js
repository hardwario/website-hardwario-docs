import React, { useState } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import { translate } from '@docusaurus/Translate';

// An editable code box with a copy button. Its colours follow the site's colour mode (the visitor's
// choice, light by default), not the operating system's: with prefers-color-scheme it showed a dark
// box on the light site. The same file lives in apps/thingsboard, apps/chirpstack and
// apps/chirpstack/chirpstack-configuration; keep the three identical.
function EditCodeBlock({ initialText }) {
  const [text, setText] = useState(initialText);
  const { colorMode } = useColorMode();
  const isDarkMode = colorMode === 'dark';
  const copyLabel = translate({ id: 'theme.editCodeBlock.copy', message: 'Copy to clipboard', description: 'The copy button of an editable code box' });
  const copiedMessage = translate({ id: 'theme.editCodeBlock.copied', message: 'Successfully copied to clipboard.', description: 'Shown after copying an editable code box' });
  const fieldLabel = translate({ id: 'theme.editCodeBlock.label', message: 'Editable code', description: 'The accessible name of an editable code box' });

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert(copiedMessage);
  };

  const containerStyle = {
    position: 'relative',
    backgroundColor: isDarkMode ? '#2d2d2d' : '#f6f7f9',
    padding: '1rem',
    borderRadius: '8px',
    overflow: 'auto',
  };

  const buttonStyle = {
    position: 'absolute',
    top: '0.5rem',
    right: '2.5rem',
    backgroundColor: isDarkMode ? '#3a3a3a' : '#ffffff',
    border: '1px solid rgba(0,0,0,0.1)',
    borderRadius: '4px',
    cursor: 'pointer',
    padding: '0.25rem',
    color: isDarkMode ? '#ccc' : '#555',
    boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
    transition: 'background-color 0.2s',
  };

  const textareaStyle = {
    width: '100%',
    minHeight: '150px',
    padding: '0.5rem',
    paddingRight: '3rem',
    fontFamily: 'monospace',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    backgroundColor: 'transparent',
    border: 'none',
    resize: 'none',
    outline: 'none',
    color: isDarkMode ? '#e0e0e0' : '#333',
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={handleCopy}
        type="button"
        title={copyLabel}
        aria-label={copyLabel}
        style={buttonStyle}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="10"
        cols="50"
        aria-label={fieldLabel}
        style={textareaStyle}
      />
    </div>
  );
}

export default EditCodeBlock;
