import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Trash2, 
  User, 
  Sparkles, 
  BookOpen, 
  Code, 
  FileSpreadsheet, 
  BrainCircuit, 
  Cpu, 
  Binary, 
  Dna, 
  Car,
  Pencil,
  Search
} from 'lucide-react';
import ResponseView from './ResponseView';

export default function ChatInterface({ messages, isLoading, mode, onSend, onClear }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when messages or loading change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input);
    setInput('');
  };

  const handleSuggestionClick = (suggestionText) => {
    if (isLoading) return;
    onSend(suggestionText);
  };

  // Define Mode-Specific Suggestions
  const taSuggestions = [
    {
      title: 'C Programming',
      text: 'Generate practice questions on pointers and memory allocation in C.',
      icon: <Code size={18} />
    },
    {
      title: 'Data Structures',
      text: 'Create a homework assignment for binary search tree traversals.',
      icon: <Binary size={18} />
    },
    {
      title: 'Database Systems',
      text: 'Create 5 practice questions on SQL indexing and normal forms.',
      icon: <FileSpreadsheet size={18} />
    },
    {
      title: 'OOP Principles',
      text: 'Design a Java programming homework covering polymorphism and inheritance.',
      icon: <BookOpen size={18} />
    }
  ];

  const raSuggestions = [
    {
      title: 'Deep Learning',
      text: 'Summarize recent literature on transformer models and self-attention optimizations.',
      icon: <BrainCircuit size={18} />
    },
    {
      title: 'Quantum Computing',
      text: 'Generate a research summary of quantum error correction algorithms.',
      icon: <Cpu size={18} />
    },
    {
      title: 'Bioinformatics',
      text: 'Compare current research methodologies in gene editing and CRISPR.',
      icon: <Dna size={18} />
    },
    {
      title: 'Sensor Fusion',
      text: 'Summarize the state of the art in LiDAR and camera fusion for autonomous vehicles.',
      icon: <Car size={18} />
    }
  ];

  const suggestions = mode === 'ta' ? taSuggestions : raSuggestions;

  return (
    <div className="interface-body">
      {messages.length === 0 ? (
        <div className={`empty-state ${mode}`}>
          <div className="welcome-icon-container">
            <div className="welcome-icon-main">
              {mode === 'ta' ? <BookOpen size={36} /> : <BrainCircuit size={36} />}
            </div>
            <div className="welcome-icon-sub">
              {mode === 'ta' ? <Sparkles size={16} /> : <Cpu size={16} />}
            </div>
          </div>
          
          <h2>
            {mode === 'ta' 
              ? 'Welcome to the TA Homework Desk!' 
              : 'Welcome to the Research Summary Engine!'}
          </h2>
          
          <p>
            {mode === 'ta'
              ? 'I can draft high-quality assignments, practice quizzes, and reference guides based on your syllabus. Select a popular query below or type your own topic.'
              : 'Provide any scientific topic or reference, and I will search scholarly databases to construct a deep literature review summary for you.'}
          </p>

          <div className="suggestions-grid">
            {suggestions.map((sug, idx) => (
              <div 
                key={idx} 
                className="suggestion-card"
                onClick={() => handleSuggestionClick(sug.text)}
              >
                <span className="suggestion-icon">{sug.icon}</span>
                <div>
                  <div style={{ fontWeight: '700', marginBottom: '2px', fontSize: '0.9rem' }}>
                    {sug.title}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                    "{sug.text}"
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="chat-history">
          {messages.map((msg, index) => (
            <div key={index} className={`message-bubble ${msg.sender}`}>
              <div className="avatar">
                {msg.sender === 'user' ? (
                  <User size={18} />
                ) : mode === 'ta' ? (
                  <BookOpen size={18} />
                ) : (
                  <BrainCircuit size={18} />
                )}
              </div>
              <div className="message-content">
                {msg.sender === 'user' ? (
                  <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                ) : (
                  <ResponseView content={msg.text} />
                )}
              </div>
            </div>
          ))}

          {/* Loader Rendering */}
          {isLoading && (
            <div className={`message-bubble assistant`}>
              <div className="avatar">
                {mode === 'ta' ? <BookOpen size={18} /> : <BrainCircuit size={18} />}
              </div>
              <div className="message-content" style={{ padding: '0.75rem 1rem' }}>
                {mode === 'ta' ? (
                  <div className="ta-loader">
                    <Pencil size={20} className="pencil-draw" />
                    <span>Drafting classroom homework...</span>
                  </div>
                ) : (
                  <div className="ra-loader">
                    <div className="radar-scan-text">
                      <span>SCANNING DATABASES...</span>
                      <span>ACTIVE</span>
                    </div>
                    <div className="radar-bar-bg">
                      <div className="radar-bar-indicator" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Input area */}
      <div className="input-area-wrapper">
        <form onSubmit={handleSubmit} className="input-container">
          <input 
            type="text" 
            className="chat-input"
            placeholder={
              mode === 'ta' 
                ? 'Ask the TA to create homework, e.g. Arrays in C...' 
                : 'Enter a research topic, e.g. Quantum Computing...'
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          
          {messages.length > 0 && (
            <button 
              type="button" 
              className="send-btn" 
              onClick={onClear}
              style={{ backgroundColor: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', boxShadow: 'none' }}
              title="Clear chat history"
              disabled={isLoading}
            >
              <Trash2 size={16} />
            </button>
          )}

          <button 
            type="submit" 
            className="send-btn" 
            disabled={!input.trim() || isLoading}
            title="Send query"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
