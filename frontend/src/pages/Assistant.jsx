import React, { useState, useRef, useEffect, useCallback } from 'react';

// Simple icon components using Unicode symbols
const Icons = {
  Mic: () => <span className="text-inherit">🎤</span>,
  MicOff: () => <span className="text-inherit">🔇</span>,
  Send: () => <span className="text-inherit">📤</span>,
  Bot: () => <span className="text-inherit">🤖</span>,
  User: () => <span className="text-inherit">👤</span>,
  ShoppingCart: () => <span className="text-inherit">🛒</span>,
  Smartphone: () => <span className="text-inherit">📱</span>,
  Tv: () => <span className="text-inherit">📺</span>,
  Package: () => <span className="text-inherit">📦</span>
};

// Enhanced ChatBot component (NO CHANGES HERE)
const ChatBot = ({ messages, onSendMessage, isTyping }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (inputValue.trim() && !isTyping) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center space-x-3">
        <Icons.Bot />
        <div>
          <h3 className="font-semibold">AI Shopping Assistant</h3>
          <p className="text-xs text-blue-100">
            🟢 Connected & Ready
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🤖</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Welcome to Your AI Shopping Assistant!</h4>
            <p className="text-gray-600 max-w-md mx-auto">
              I'm here to help you find products, compare prices, and answer all your shopping questions.
              Try asking me about electronics, groceries, or anything else!
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {message.sender === 'user' ? <Icons.User /> : <Icons.Bot />}
                </div>
                <div className={`px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'bg-white text-gray-900 border border-gray-200 rounded-bl-md shadow-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <span className={`text-xs mt-1 block ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {message.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="flex items-start space-x-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-200 text-gray-600">
                <Icons.Bot />
              </div>
              <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-md shadow-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex space-x-3 items-end">
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about products, prices, or anything shopping related..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none min-h-[48px] max-h-[120px]"
              disabled={isTyping}
              rows={1}
            />
          </div>
          <button
            onClick={handleSubmit}
            disabled={!inputValue.trim() || isTyping}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg disabled:hover:scale-100"
          >
            <Icons.Send />
          </button>
        </div>
      </div>
    </div>
  );
};

// Enhanced VoiceInput component (NO CHANGES HERE)
const VoiceInput = ({ onTranscriptionReady, isListening, onToggleListening }) => {
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      setError('Speech recognition not supported in this browser');
    }
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    setError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      console.log('Speech recognition started');
      onToggleListening(true);
      setTranscript('');
      setConfidence(0);
      setError('');
    };

    recognition.onresult = (event) => {
      console.log('Speech recognition result:', event);
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript;

        if (result.isFinal) {
          finalTranscript += transcript;
          setConfidence(result[0].confidence);
          console.log('Final transcript:', finalTranscript);
        } else {
          interimTranscript += transcript;
          console.log('Interim transcript:', interimTranscript);
        }
      }

      const currentTranscript = finalTranscript || interimTranscript;
      setTranscript(currentTranscript);

      if (finalTranscript.trim()) {
        console.log('Sending final transcript to parent:', finalTranscript);
        setTimeout(() => {
          onTranscriptionReady(finalTranscript.trim());
          recognition.stop();
        }, 500);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      onToggleListening(false);

      let errorMessage = 'Voice recognition error occurred.';
      switch (event.error) {
        case 'no-speech':
          errorMessage = 'No speech detected. Please try speaking clearly.';
          break;
        case 'audio-capture':
          errorMessage = 'Microphone not available. Please check permissions.';
          break;
        case 'not-allowed':
          errorMessage = 'Microphone access denied. Please allow microphone permissions.';
          break;
        case 'network':
          errorMessage = 'Network error. Please check your connection.';
          break;
        case 'aborted':
          errorMessage = 'Speech recognition was aborted.';
          break;
        default:
          errorMessage = `Speech recognition error: ${event.error}`;
      }

      setError(errorMessage);
    };

    recognition.onend = () => {
      console.log('Speech recognition ended');
      onToggleListening(false);
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      onToggleListening(false);
      setError('Could not start voice recognition. Please try again.');
    }
  }, [isSupported, onToggleListening, onTranscriptionReady]);

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center space-x-2">
          <Icons.Mic />
          <span>Voice Input</span>
        </h3>

        {!isSupported ? (
          <div className="text-red-500 mb-4">
            <p className="text-sm">Speech recognition is not supported in your browser</p>
            <p className="text-xs text-gray-500 mt-1">Try using Chrome, Edge, or Safari</p>
          </div>
        ) : (
          <>
            <button
              onClick={isListening ? stopListening : startListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-300 shadow-lg hover:shadow-xl ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse scale-110'
                  : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105'
              }`}
            >
              {isListening ? <Icons.MicOff /> : <Icons.Mic />}
            </button>

            <p className="text-sm text-gray-600 mt-3">
              {isListening ? 'Listening... Speak now!' : 'Click to start voice input'}
            </p>

            {error && (
              <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200 text-sm text-red-700">
                <strong className="text-xs text-red-500">ERROR:</strong>
                <p className="text-red-800 mt-1">{error}</p>
              </div>
            )}

            {transcript && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg border text-sm text-gray-700">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-xs text-gray-500">TRANSCRIPTION:</strong>
                  {confidence > 0 && (
                    <span className="text-xs text-green-600">
                      {Math.round(confidence * 100)}% confident
                    </span>
                  )}
                </div>
                <p className="text-gray-900">{transcript}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// --- START OF CHANGES ---

// 1. Centralized Data Structure for Responses
// This makes the generateAIResponse function much cleaner and easier to manage.
const responseData = [
  {
    keywords: ['tv', 'television'],
    response: "I'd be happy to help you find the perfect TV! 📺 Here are some excellent options:\n\n🏆 **Best Overall:**\n• Samsung 55\" QN90C Neo QLED - $1,299 (Premium picture quality)\n• LG C3 55\" OLED - $1,199 (Perfect blacks, gaming features)\n\n💰 **Best Value:**\n• TCL 55\" C745 QLED - $599 (Great features for the price)\n• Hisense 55\" U7K - $649 (Bright, colorful display)\n\n🎮 **Best for Gaming:**\n• Sony X90L 55\" - $899 (Low input lag, VRR support)\n\nWhat's your budget range? And do you prioritize picture quality, smart features, or gaming performance?",
  },
  {
    keywords: ['phone', 'smartphone', 'iphone', 'android'],
    response: "📱 Looking for a new smartphone? Here are the top recommendations:\n\n🍎 **iPhone Options:**\n• iPhone 15 Pro - $999 (Best camera system, titanium build)\n• iPhone 15 - $799 (Great all-around phone)\n• iPhone 14 - $699 (Still excellent, now more affordable)\n\n🤖 **Android Champions:**\n• Samsung Galaxy S24 Ultra - $1,199 (S Pen, incredible zoom)\n• Google Pixel 8 Pro - $999 (Best AI features, pure Android)\n• OnePlus 12 - $799 (Fast charging, flagship performance)\n\n💰 **Budget Winners:**\n• Pixel 7a - $499 (Excellent camera for the price)\n• Samsung Galaxy A54 - $449 (Great display, reliable)\n\nWhat's most important to you: camera quality, battery life, gaming performance, or budget?",
  },
  {
    keywords: ['grocery', 'food', 'supermarket'],
    response: "🛒 Great! I can help you find the best grocery deals and shopping tips:\n\n💰 **Today's Hot Deals:**\n• Fresh produce - 25% off organic vegetables at Whole Foods\n• Dairy - Buy 2 get 1 free on milk at Target\n• Meat - 30% off premium steaks at Costco\n• Pantry - Rice, pasta, and canned goods on sale at Walmart\n\n📱 **Money-Saving Apps:**\n• Honey - Automatic coupon codes\n• Ibotta - Cash back on groceries\n• Rakuten - Earn rewards shopping\n• Store apps - Exclusive member deals\n\n📝 **Smart Shopping Tips:**\n• Shop sales first, then plan meals\n• Buy store brands for 20-30% savings\n• Check unit prices, not just total price\n• Use store loyalty programs\n\nNeed help with a specific shopping list or finding deals on particular items?",
  },
  {
    keywords: ['laptop', 'gaming', 'computer'],
    response: "💻 Gaming laptops under $1500? Here are the best options:\n\n🎮 **Best Gaming Performance:**\n• ASUS ROG Strix G15 - $1,399 (RTX 4060, Ryzen 7)\n• MSI Katana 15 - $1,199 (RTX 4050, Intel i7)\n• Lenovo Legion 5 Pro - $1,299 (Excellent cooling, RTX 4060)\n\n💰 **Best Value:**\n• Acer Nitro 5 - $899 (GTX 1650, great starter laptop)\n• HP Pavilion Gaming - $999 (RTX 4050, good build quality)\n\n🏢 **Work + Gaming:**\n• ASUS TUF Gaming A15 - $1,099 (Great battery life)\n• Dell G15 Gaming - $1,149 (Professional look, solid performance)\n\n**Key Specs to Consider:**\n• GPU: RTX 4060 for 1080p high settings\n• RAM: 16GB minimum for modern games\n• Storage: SSD for fast loading\n• Display: 144Hz for competitive gaming\n\nWhat games do you want to play? And do you need it for work/school too?",
  },
  {
    keywords: ['headphones', 'earbuds', 'audio'],
    response: "🎧 Looking for great audio gear? Here are my top picks:\n\n🔇 **Best Noise Cancelling:**\n• Sony WH-1000XM5 - $399 (Industry-leading ANC)\n• Bose QuietComfort 45 - $329 (Comfortable for long use)\n• Apple AirPods Pro 2 - $249 (Best for iPhone users)\n\n🎵 **Best Sound Quality:**\n• Sennheiser HD 660S2 - $599 (Audiophile wired)\n• Audio-Technica ATH-M50xBT2 - $199 (Great wireless)\n• Beyerdynamic DT 770 Pro - $179 (Studio reference)\n\n💰 **Best Value:**\n• Sony WH-CH720N - $149 (Good ANC on budget)\n• JBL Tune 770NC - $129 (Bass-heavy, affordable)\n• Anker Soundcore Q30 - $79 (Amazing value)\n\n🏃 **Best for Exercise:**\n• Beats Fit Pro - $199 (Secure fit, great sound)\n• Jabra Elite 85t - $179 (Sweat-resistant)\n\nWhat's your primary use: music, calls, gaming, or exercise?",
  },
  {
    keywords: ['hello', 'hi', 'hey'],
    response: "Hello! 👋 Welcome to your AI Shopping Assistant! I'm here to help you find the perfect products, compare prices, and get the best deals.\n\n✨ **What I can help you with:**\n• 📱 Electronics & tech gadgets\n• 🛒 Groceries & household essentials\n• 👕 Fashion & clothing\n• 🏠 Home & garden supplies\n• 🎮 Gaming gear & entertainment\n• 💄 Beauty & personal care\n• 🚗 Automotive accessories\n• 📚 Books & educational materials\n\n💡 **Try saying:**\n• \"Show me the best smartphones under $800\"\n• \"I need a gaming laptop for college\"\n• \"Where can I find organic groceries on sale?\"\n• \"What's the best noise-canceling headphones?\"\n\nWhat can I help you shop for today?",
  },
  {
    keywords: ['help', 'what can you do'],
    response: "I'm your personal shopping expert! 🛍️ Here's how I can assist you:\n\n🔍 **Product Research:**\n• Find and compare products across categories\n• Get detailed specs and reviews\n• Check current prices and availability\n\n💰 **Deal Hunting:**\n• Find the best discounts and sales\n• Compare prices across multiple stores\n• Alert you to price drops and promotions\n\n📊 **Smart Recommendations:**\n• Personalized suggestions based on your needs\n• \"Best of\" lists in every category\n• Budget-friendly alternatives\n\n🛒 **Shopping Strategy:**\n• When to buy for maximum savings\n• Store loyalty programs and cashback apps\n• Seasonal shopping calendars\n\n💬 **Just ask me things like:**\n• \"What's the best coffee maker under $200?\"\n• \"I need running shoes for flat feet\"\n• \"Show me deals on winter coats\"\n• \"Compare iPhone vs Samsung phones\"\n\nWhat would you like to explore first?",
  },
  {
    keywords: ['deal', 'sale', 'discount', 'cheap'],
    response: "💰 Looking for the best deals? Here are today's hottest savings:\n\n🔥 **Flash Sales (Limited Time):**\n• Electronics: Up to 40% off at Best Buy\n• Fashion: 50% off winter clothing at Macy's\n• Home goods: 30% off furniture at Wayfair\n• Beauty: Buy 2 get 1 free at Ulta\n\n🛒 **Grocery Deals:**\n• Whole Foods: 25% off organic produce\n• Target: Circle offers up to 50% off\n• Costco: Bulk savings on household items\n\n💳 **Cashback & Rewards:**\n• Credit cards: 5% back on rotating categories\n• Rakuten: Up to 10% cashback online\n• Store apps: Exclusive member pricing\n\n📅 **Upcoming Sales Calendar:**\n• Presidents Day (Feb): Appliances, mattresses\n• Spring cleaning (Mar): Home organization\n• Tax season (Apr): Electronics, software\n\n💡 **Pro tip:** Sign up for price alerts on items you want - I can help you track when they go on sale!\n\nWhat specific category are you looking for deals in?",
  },
];

const genericCategories = ['electronics', 'clothing', 'home goods', 'beauty', 'automotive', 'sports', 'books', 'toys', 'appliances'];


const Assistant = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // --- REFACTORED generateAIResponse function ---
  const generateAIResponse = async (userMessage) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const message = userMessage.toLowerCase();

    // 2. Find a matching response from the data structure
    const foundResponse = responseData.find(item =>
      item.keywords.some(keyword => message.includes(keyword))
    );

    if (foundResponse) {
      return foundResponse.response;
    }

    // 3. Fallback to generic category response if no specific match
    const matchedCategory = genericCategories.find(cat => message.includes(cat));
    if (matchedCategory) {
      return `Great choice! I'd love to help you find the perfect ${matchedCategory} products. 🛍️\n\nWhile I'm currently running in demo mode, here's what I would typically do for you:\n\n✅ **Research & Compare:**\n• Search thousands of products in ${matchedCategory}\n• Compare prices across major retailers\n• Check current deals and promotions\n• Read customer reviews and ratings\n\n✅ **Personalized Recommendations:**\n• Filter by your budget and preferences\n• Suggest the best value options\n• Highlight premium vs budget choices\n• Consider your specific needs\n\n✅ **Smart Shopping:**\n• Find coupon codes and cashback offers\n• Check inventory and delivery options\n• Alert you to price drops\n• Provide buying guides and tips\n\n💬 **To get started, try being more specific:**\n• "Best wireless headphones under $200"\n• "I need a winter coat for cold weather"\n• "Show me highly-rated kitchen appliances"\n• "What's the best smartphone for photography?"\n\nWhat specific ${matchedCategory} item are you looking for?`;
    }

    // 4. Final fallback with better engagement if no category or keyword matches
    return `I'm here to help you with "${userMessage}"! 🤖\n\nWhile I'm currently in demo mode, I'm designed to be your comprehensive shopping assistant. Here's what I can help you discover:\n\n🛍️ **Popular Categories:**\n• Tech & Electronics (phones, laptops, gaming)\n• Home & Kitchen (appliances, furniture, decor)\n• Fashion & Beauty (clothing, accessories, skincare)\n• Sports & Outdoors (fitness, camping, sports gear)\n• Health & Wellness (supplements, personal care)\n\n💡 **Try asking me:**\n• "What's the best [product] for [specific need]?\n• "Show me deals on [category]"\n• "Compare [product A] vs [product B]"\n• "I need [product] under $[budget]"\n\n🎯 **Pro tip:** The more specific you are, the better I can help! Include your budget, intended use, and any preferences.\n\nWhat specific product or category would you like to explore?`;
  };
  // --- END OF REFACTORED generateAIResponse function ---

  const handleSendMessage = async (messageText) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Add user message
    const userMessage = {
      text: messageText,
      sender: 'user',
      timestamp: timestamp
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const aiResponse = await generateAIResponse(messageText);
      const assistantMessage = {
        text: aiResponse,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage = {
        text: "I'm sorry, I encountered an error processing your request. Please try again or rephrase your question.",
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoiceTranscription = (transcriptionText) => {
    console.log('Received transcription:', transcriptionText);
    if (transcriptionText && transcriptionText.trim()) {
      handleSendMessage(transcriptionText);
    }
  };

  const toggleListening = (listening) => {
    setIsListening(listening);
  };

  const quickActions = [
    { icon: Icons.Tv, text: 'Show me the best 4K TVs under $1000', label: 'Best TVs' },
    { icon: Icons.Smartphone, text: 'Latest smartphones with best cameras', label: 'Top Phones' },
    { icon: Icons.ShoppingCart, text: 'Best grocery deals and discounts today', label: 'Grocery Deals' },
    { icon: Icons.Package, text: 'Help me find gaming laptops under $1500', label: 'Gaming Laptops' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="text-5xl">🤖</div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              AI Shopping Assistant
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Your intelligent shopping companion powered by advanced AI. Get personalized recommendations,
              price comparisons, and instant answers to all your shopping questions.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Voice Input */}
            <VoiceInput
              onTranscriptionReady={handleVoiceTranscription}
              isListening={isListening}
              onToggleListening={toggleListening}
            />

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(action.text)}
                    className="w-full flex items-center space-x-3 text-left text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-3 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-200"
                  >
                    <action.icon />
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Status Indicator */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-gray-700">
                  AI Assistant Ready
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Demo Mode - Simulated Responses</p>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-4">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Pro Tips:</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Use voice input for hands-free shopping</li>
                <li>• Ask for specific price ranges</li>
                <li>• Try: "Show me TVs under $1000"</li>
                <li>• Say: "Best smartphones with cameras"</li>
              </ul>
            </div>
          </div>

          {/* ChatBot Section */}
          <div className="lg:col-span-3">
            <div className="h-[700px]">
              <ChatBot
                messages={messages}
                onSendMessage={handleSendMessage}
                isTyping={isTyping}
              />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-2xl">🤖</div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered Intelligence</h3>
            <p className="text-gray-600">Get personalized product recommendations powered by advanced AI that understands your preferences and shopping needs.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-2xl">🎤</div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Voice Shopping</h3>
            <p className="text-gray-600">Shop hands-free using natural voice commands. Just speak naturally and let our AI understand exactly what you're looking for.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="text-2xl">📦</div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Instant Product Help</h3>
            <p className="text-gray-600">Get immediate assistance with product details, comparisons, availability checks, and expert shopping advice tailored to you.</p>
          </div>
        </div>

        {/* Call-to-Action Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
            Ask me anything about products, prices, comparisons, or get personalized recommendations.
            I'm here to make your shopping experience amazing!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">📱 Electronics</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">🏠 Home & Garden</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">👕 Fashion</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">🍎 Groceries</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">🎮 Gaming</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assistant;