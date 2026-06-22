import React, { useState, useEffect } from 'react';
import ThemeToggle from './components/ThemeToggle';
import AgentHeader from './components/AgentHeader';
import ChatInterface from './components/ChatInterface';

// Helper to safely parse workflow responses
function parseWorkflowResponse(data, mode) {
  if (!data) return "No response content received from server.";
  
  // Case 1: If it has direct "Workflow Response" field
  const response = data["Workflow Response"];
  if (response !== undefined) {
    if (typeof response === 'string') {
      return response;
    }
    
    // Check if it's a LangChain state dict with messages array
    if (response && response.messages && Array.isArray(response.messages)) {
      const messages = response.messages;
      
      // Look for the last AI/Assistant message content
      for (let i = messages.length - 1; i >= 0; i--) {
        const msg = messages[i];
        if (msg && typeof msg.content === 'string' && msg.content.trim() !== '') {
          // Check if this is an AI message rather than human or tool
          const isTool = msg.type === 'tool' || msg.id?.includes('ToolMessage') || (msg.repr && msg.repr.includes('ToolMessage'));
          const isHuman = msg.type === 'human';
          if (!isTool && !isHuman) {
            return msg.content;
          }
        }
      }
      
      // Fallback: Return the content of the very last message in the array
      const lastMsg = messages[messages.length - 1];
      if (lastMsg && typeof lastMsg.content === 'string') {
        return lastMsg.content;
      }
    }
    
    // If "Workflow Response" is a dictionary, stringify it nicely
    if (typeof response === 'object') {
      return JSON.stringify(response, null, 2);
    }
    return String(response);
  }
  
  // Case 2: Direct text response
  if (typeof data === 'string') {
    return data;
  }
  
  // Case 3: Other structured object
  return JSON.stringify(data, null, 2);
}

export default function App() {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('agent_mode') || 'ta';
  });

  const [taMessages, setTaMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('ta_chat_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [raMessages, setRaMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('ra_chat_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  // Sync mode changes to localStorage
  useEffect(() => {
    localStorage.setItem('agent_mode', mode);
  }, [mode]);

  // Sync TA messages to localStorage
  useEffect(() => {
    localStorage.setItem('ta_chat_history', JSON.stringify(taMessages));
  }, [taMessages]);

  // Sync RA messages to localStorage
  useEffect(() => {
    localStorage.setItem('ra_chat_history', JSON.stringify(raMessages));
  }, [raMessages]);

  const activeMessages = mode === 'ta' ? taMessages : raMessages;

  const handleSend = async (queryText) => {
    if (!queryText.trim() || isLoading) return;

    // 1. Add User message to the active history
    const userMessage = { sender: 'user', text: queryText };
    if (mode === 'ta') {
      setTaMessages((prev) => [...prev, userMessage]);
    } else {
      setRaMessages((prev) => [...prev, userMessage]);
    }

    setIsLoading(true);

    try {
      // Encode query parameter safely
      const encodedQuery = encodeURIComponent(queryText.trim());
      let endpoint = '';
      
      if (mode === 'ta') {
        endpoint = `https://research-assistant-32764074468.asia-south1.run.app/generate-homework/${encodedQuery}`;
      } else {
        endpoint = `https://research-assistant-32764074468.asia-south1.run.app/generate_research_summary/${encodedQuery}`;
      }

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const data = await response.json();
      const parsedText = parseWorkflowResponse(data, mode);
      
      const assistantMessage = { sender: 'assistant', text: parsedText };
      if (mode === 'ta') {
        setTaMessages((prev) => [...prev, assistantMessage]);
      } else {
        setRaMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (err) {
      console.error("API Fetch Error:", err);
      const errorMessage = { 
        sender: 'assistant', 
        text: `⚠️ **Connection Error:** Could not contact the agent server.\n\n*Details: ${err.message}*\n\nPlease check your network connection or try again later.` 
      };
      if (mode === 'ta') {
        setTaMessages((prev) => [...prev, errorMessage]);
      } else {
        setRaMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear this agent's chat history?")) {
      if (mode === 'ta') {
        setTaMessages([]);
      } else {
        setRaMessages([]);
      }
    }
  };

  return (
    <div className={`app-container theme-${mode}`}>
      <div className="workspace">
        <div className="top-bar">
          <AgentHeader mode={mode} />
          <ThemeToggle mode={mode} setMode={setMode} />
        </div>
        
        <ChatInterface 
          messages={activeMessages}
          isLoading={isLoading}
          mode={mode}
          onSend={handleSend}
          onClear={handleClear}
        />
      </div>
    </div>
  );
}
