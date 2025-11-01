import React, { useState, useRef, useEffect } from 'react';

const ChatBot = () => {
  // State management using hooks
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Ref for auto-scrolling to bottom of chat
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle message submission
  const handleSubmit = async () => {
    // Don't submit if input is empty or already loading
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue(''); // Clear input immediately
    setError(''); // Clear any previous errors

    // Add user message to chat history
    const newUserMessage = {
      id: Date.now(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);

    try {
      // Simulate API call to /api/ai/chat
      // In a real app, you would use axios like this:
      // const response = await axios.post('/api/ai/chat', { message: userMessage });
      
      // For demo purposes, we'll simulate the API response
      const response = await simulateAPICall(userMessage);
      
      // Add AI response to chat history
      const aiMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prevMessages => [...prevMessages, aiMessage]);

    } catch (err) {
      console.error('Error fetching AI response:', err);
      setError('Sorry, I encountered an error. Please try again.');
      
      // Add error message to chat
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
        isError: true
      };

      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Simulate API call for demo purposes
  const simulateAPICall = (userMessage) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses = [
          "That's an interesting question! Let me help you with that.",
          "I understand what you're asking. Here's what I think...",
          "Great question! Based on what you've told me, I'd suggest...",
          "I can help you with that. Here's my response to your query.",
          "Thanks for asking! Let me provide you with some information about that."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        resolve({
          data: {
            response: `${randomResponse} You asked: "${userMessage}"`
          }
        });
      }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
    });
  };

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Clear chat history
  const clearChat = () => {
    setMessages([]);
    setError('');
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={styles.container}>
      {/* Chat Header */}
      <div style={styles.header}>
        <h2 style={styles.title}>🤖 AI Chat Assistant</h2>
        <button 
          onClick={clearChat} 
          style={styles.clearButton}
          disabled={messages.length === 0}
        >
          Clear Chat
        </button>
      </div>

      {/* Chat Messages Area */}
      <div style={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div style={styles.welcomeMessage}>
            <p>👋 Welcome! Ask me anything and I'll do my best to help.</p>
          </div>
        ) : (
          messages.map((message) => (
            <div 
              key={message.id} 
              style={{
                ...styles.messageWrapper,
                ...(message.sender === 'user' ? styles.userMessageWrapper : styles.aiMessageWrapper)
              }}
            >
              <div 
                style={{
                  ...styles.message,
                  ...(message.sender === 'user' ? styles.userMessage : styles.aiMessage),
                  ...(message.isError ? styles.errorMessage : {})
                }}
              >
                <div style={styles.messageText}>{message.text}</div>
                <div style={styles.timestamp}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))
        )}
        
        {/* Loading indicator */}
        {isLoading && (
          <div style={styles.loadingWrapper}>
            <div style={styles.loadingMessage}>
              <div style={styles.loadingDots}>
                <span style={styles.loadingDot}>●</span>
                <span style={{...styles.loadingDot, animationDelay: '0.3s'}}>●</span>
                <span style={{...styles.loadingDot, animationDelay: '0.6s'}}>●</span>
              </div>
              <div style={styles.loadingText}>AI is thinking...</div>
            </div>
          </div>
        )}
        
        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div style={styles.inputSection}>
        <div style={styles.inputWrapper}>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            style={styles.textInput}
            disabled={isLoading}
          />
          <button 
            onClick={handleSubmit}
            style={{
              ...styles.submitButton,
              ...(isLoading || !inputValue.trim() ? styles.submitButtonDisabled : {})
            }}
            disabled={isLoading || !inputValue.trim()}
          >
            {isLoading ? '⏳' : '📤'}
          </button>
        </div>
        {error && <div style={styles.errorText}>{error}</div>}
      </div>
    </div>
  );
};

// Styles object
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '600px',
    maxWidth: '800px',
    margin: '20px auto',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    borderBottom: '1px solid #e0e0e0',
    backgroundColor: '#f8f9fa'
  },
  
  title: {
    margin: '0',
    color: '#333',
    fontSize: '18px',
    fontWeight: '600'
  },
  
  clearButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '500',
    transition: 'background-color 0.2s'
  },
  
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    backgroundColor: '#fafafa'
  },
  
  welcomeMessage: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    padding: '40px 20px'
  },
  
  messageWrapper: {
    display: 'flex',
    marginBottom: '12px'
  },
  
  userMessageWrapper: {
    justifyContent: 'flex-end'
  },
  
  aiMessageWrapper: {
    justifyContent: 'flex-start'
  },
  
  message: {
    maxWidth: '70%',
    padding: '12px 16px',
    borderRadius: '18px',
    wordWrap: 'break-word'
  },
  
  userMessage: {
    backgroundColor: '#007bff',
    color: 'white',
    borderBottomRightRadius: '6px'
  },
  
  aiMessage: {
    backgroundColor: '#e9ecef',
    color: '#333',
    borderBottomLeftRadius: '6px'
  },
  
  errorMessage: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb'
  },
  
  messageText: {
    marginBottom: '4px',
    lineHeight: '1.4'
  },
  
  timestamp: {
    fontSize: '11px',
    opacity: '0.7',
    textAlign: 'right'
  },
  
  loadingWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    marginBottom: '12px'
  },
  
  loadingMessage: {
    backgroundColor: '#e9ecef',
    padding: '12px 16px',
    borderRadius: '18px',
    borderBottomLeftRadius: '6px',
    maxWidth: '70%'
  },
  
  loadingDots: {
    display: 'flex',
    gap: '4px',
    marginBottom: '4px'
  },
  
  loadingDot: {
    fontSize: '12px',
    opacity: '0.4',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  
  loadingText: {
    fontSize: '12px',
    color: '#666',
    fontStyle: 'italic'
  },
  
  inputSection: {
    padding: '16px 20px',
    borderTop: '1px solid #e0e0e0',
    backgroundColor: '#ffffff'
  },
  
  inputWrapper: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  },
  
  textInput: {
    flex: 1,
    padding: '12px 16px',
    border: '1px solid #d0d7de',
    borderRadius: '24px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    backgroundColor: '#ffffff'
  },
  
  submitButton: {
    padding: '12px 16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '24px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.2s',
    minWidth: '50px'
  },
  
  submitButtonDisabled: {
    backgroundColor: '#6c757d',
    cursor: 'not-allowed'
  },
  
  errorText: {
    color: '#dc3545',
    fontSize: '12px',
    marginTop: '8px',
    textAlign: 'center'
  }
};

export default ChatBot;