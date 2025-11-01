import React, { useState, useEffect, useRef } from 'react';

const VoiceInput = ({ 
  onTextReady = () => {},
  placeholder = "Click the microphone to start recording...",
  maxDuration = 30000, // 30 seconds max recording
  language = 'en-US'
}) => {
  // State management
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [confidence, setConfidence] = useState(0);

  // Refs
  const recognitionRef = useRef(null);
  const timeoutRef = useRef(null);

  // Check browser support on component mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      
      // Initialize speech recognition
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language;
      recognition.maxAlternatives = 1;

      // Event handlers
      recognition.onstart = () => {
        setIsListening(true);
        setError('');
        console.log('Voice recognition started');
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript;
            setConfidence(result[0].confidence);
          } else {
            interimTranscript += result[0].transcript;
          }
        }

        // Update transcript with both final and interim results
        const fullTranscript = finalTranscript || interimTranscript;
        setTranscript(fullTranscript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        switch (event.error) {
          case 'no-speech':
            setError('No speech detected. Please try again.');
            break;
          case 'audio-capture':
            setError('Microphone not accessible. Please check permissions.');
            break;
          case 'not-allowed':
            setError('Microphone access denied. Please allow microphone access.');
            break;
          case 'network':
            setError('Network error. Please check your connection.');
            break;
          default:
            setError(`Speech recognition error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        console.log('Voice recognition ended');
        
        // Clear timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
      setError('Speech recognition not supported in this browser.');
    }

    // Cleanup
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [language]);

  // Start recording
  const startRecording = () => {
    if (!isSupported || !recognitionRef.current) {
      setError('Speech recognition not available.');
      return;
    }

    try {
      setError('');
      setTranscript('');
      setConfidence(0);
      
      recognitionRef.current.start();
      
      // Set maximum recording duration
      timeoutRef.current = setTimeout(() => {
        stopRecording();
        setError('Recording stopped: Maximum duration reached.');
      }, maxDuration);
      
    } catch (err) {
      console.error('Error starting recognition:', err);
      setError('Failed to start recording. Please try again.');
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  // Handle microphone button click
  const handleMicClick = () => {
    if (isListening) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // Handle manual text input
  const handleTextChange = (e) => {
    setTranscript(e.target.value);
  };

  // Send transcribed text to parent component
  const handleSendText = () => {
    if (transcript.trim()) {
      onTextReady(transcript.trim());
      setTranscript('');
      setConfidence(0);
    }
  };

  // Clear text and reset
  const handleClear = () => {
    setTranscript('');
    setError('');
    setConfidence(0);
    if (isListening) {
      stopRecording();
    }
  };

  // Request microphone permission
  const requestMicPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setError('');
    } catch (err) {
      setError('Microphone permission denied. Please allow access to use voice input.');
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>🎤 Voice Input</h3>
        {!isSupported && (
          <div style={styles.unsupportedBadge}>Not Supported</div>
        )}
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Microphone Button */}
        <div style={styles.micSection}>
          <button
            onClick={handleMicClick}
            disabled={!isSupported}
            style={{
              ...styles.micButton,
              ...(isListening ? styles.micButtonActive : {}),
              ...((!isSupported) ? styles.micButtonDisabled : {})
            }}
          >
            {isListening ? '🔴' : '🎤'}
          </button>
          
          <div style={styles.micStatus}>
            {isListening ? (
              <div style={styles.listeningIndicator}>
                <div style={styles.pulseAnimation}></div>
                <span style={styles.statusText}>Listening...</span>
              </div>
            ) : (
              <span style={styles.statusText}>
                {isSupported ? 'Click to start recording' : 'Not supported'}
              </span>
            )}
          </div>
        </div>

        {/* Transcript Display */}
        <div style={styles.transcriptSection}>
          <textarea
            value={transcript}
            onChange={handleTextChange}
            placeholder={placeholder}
            style={styles.transcriptInput}
            rows={4}
            disabled={isListening}
          />
          
          {/* Confidence Score */}
          {confidence > 0 && (
            <div style={styles.confidenceScore}>
              Confidence: {Math.round(confidence * 100)}%
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button
            onClick={handleClear}
            style={styles.clearButton}
            disabled={!transcript && !isListening}
          >
            Clear
          </button>
          
          <button
            onClick={handleSendText}
            style={{
              ...styles.sendButton,
              ...((!transcript.trim()) ? styles.sendButtonDisabled : {})
            }}
            disabled={!transcript.trim() || isListening}
          >
            Send Text
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div style={styles.errorMessage}>
            <span style={styles.errorIcon}>⚠️</span>
            {error}
            {error.includes('permission') && (
              <button onClick={requestMicPermission} style={styles.permissionButton}>
                Grant Permission
              </button>
            )}
          </div>
        )}

        {/* Browser Support Info */}
        {!isSupported && (
          <div style={styles.supportInfo}>
            <p>Speech recognition is not supported in this browser.</p>
            <p>Try using Chrome, Edge, or Safari for the best experience.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Styles object
const styles = {
  container: {
    maxWidth: '500px',
    margin: '20px auto',
    padding: '20px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e2e8f0',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },

  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '1px solid #e2e8f0'
  },

  title: {
    margin: '0',
    fontSize: '18px',
    fontWeight: '600',
    color: '#2d3748'
  },

  unsupportedBadge: {
    fontSize: '12px',
    padding: '4px 8px',
    backgroundColor: '#fed7d7',
    color: '#c53030',
    borderRadius: '4px',
    fontWeight: '500'
  },

  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },

  micSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },

  micButton: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    border: '3px solid #3182ce',
    backgroundColor: '#ffffff',
    fontSize: '32px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  micButtonActive: {
    backgroundColor: '#3182ce',
    boxShadow: '0 0 20px rgba(49, 130, 206, 0.5)',
    animation: 'pulse 1.5s ease-in-out infinite'
  },

  micButtonDisabled: {
    backgroundColor: '#f7fafc',
    borderColor: '#cbd5e0',
    cursor: 'not-allowed',
    opacity: '0.6'
  },

  micStatus: {
    textAlign: 'center'
  },

  listeningIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },

  pulseAnimation: {
    width: '12px',
    height: '12px',
    backgroundColor: '#e53e3e',
    borderRadius: '50%',
    animation: 'pulse 1s ease-in-out infinite'
  },

  statusText: {
    fontSize: '14px',
    color: '#718096',
    fontWeight: '500'
  },

  transcriptSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },

  transcriptInput: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    resize: 'vertical',
    minHeight: '100px',
    outline: 'none',
    transition: 'border-color 0.2s ease'
  },

  confidenceScore: {
    fontSize: '12px',
    color: '#718096',
    textAlign: 'right',
    fontStyle: 'italic'
  },

  actionButtons: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center'
  },

  clearButton: {
    padding: '10px 20px',
    backgroundColor: '#f7fafc',
    color: '#4a5568',
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },

  sendButton: {
    padding: '10px 20px',
    backgroundColor: '#3182ce',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },

  sendButtonDisabled: {
    backgroundColor: '#cbd5e0',
    cursor: 'not-allowed'
  },

  errorMessage: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#fed7d7',
    color: '#c53030',
    borderRadius: '6px',
    fontSize: '14px',
    border: '1px solid #feb2b2'
  },

  errorIcon: {
    fontSize: '16px'
  },

  permissionButton: {
    marginLeft: '8px',
    padding: '4px 8px',
    backgroundColor: '#c53030',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer'
  },

  supportInfo: {
    textAlign: 'center',
    padding: '16px',
    backgroundColor: '#edf2f7',
    borderRadius: '6px',
    color: '#4a5568',
    fontSize: '14px'
  }
};

export default VoiceInput;