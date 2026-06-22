import React from 'react';
import ReactMarkdown from 'react-markdown';

export default function ResponseView({ content }) {
  if (!content) return null;

  return (
    <div className="prose">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
