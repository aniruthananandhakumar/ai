import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowLeft, Loader, HomeIcon } from 'lucide-react';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);



  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
  
    const newMessage = {
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
  
    setMessages((prev) => [...prev, newMessage]);
    setInputMessage('');
    setIsLoading(true);
  
    try {
      const response = await fetch('https://dragon-port.onrender.com/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: inputMessage }),
      });
  
      if (!response.ok) {
        throw new Error('Failed to fetch response from the server');
      }
  
      const data = await response.json();
  
      const botMessage = {
        text: data.response,
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
  
      setCurrentResponse(data.response);
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  // const handleSendMessage = async (e) => {
  //   e.preventDefault();
  //   if (!inputMessage.trim()) return;

  //   const newMessage = {
  //     text: inputMessage,
  //     sender: 'user',
  //     timestamp: new Date().toISOString(),
  //   };

  //   setMessages((prev) => [...prev, newMessage]);
  //   setInputMessage('');
  //   setIsLoading(true);

  //   try {
  //     // Simulated API call with delayed response
  //     const response = await new Promise((resolve) => {
  //       setTimeout(() => {
  //         resolve({
  //           text: `This is a sample response to: "${inputMessage}"`,
  //           sender: 'bot',
  //           timestamp: new Date().toISOString(),
  //         });
  //       }, 2000);
  //     });

  //     setCurrentResponse(response.text);
  //     setMessages((prev) => [...prev, response]);
  //   } catch (error) {
  //     console.error('Error:', error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // return (
  //   <div className="min-h-screen bg-yellow-50 flex">
  //     {/* Left Section - Talk Bubble */}
  //     <div style= {{ backgroundColor: '#f3e7e3' }} className="relative w-1/3 bg-white p-8 border-r border-gray-200">
  //       <Link to="/" className="absolute top-4 left-4">
  //       <HomeIcon className="absolute top-4 left-4 text-gray-500 cursor-pointer" />
  //       <div className="absolute top-4 left-12 text-gray-500 text-lg cursor-pointer">
  //           Home
  //       </div>
  //       </Link>
  //       <motion.div
  //         initial={{ opacity: 0, y: 20 }}
  //         animate={{ opacity: 1, y: 0 }}
  //         className="relative mt-20"
  //       >
  //         <div className="bg-white text-black p-6 rounded-2xl ml-24 rounded-bl-none shadow-lg">
  //           <p className="text-lg">
  //             {currentResponse || "Hey there! Send me a message to start chatting!"}
  //           </p>
  //         </div>
  //         <div className="w-4 h-4 bg-blue-250 transform rotate-45 absolute -bottom-2 left-6"></div>
  //       </motion.div>

  //       <div className="absolute bottom-5 mt-auto text-sm text-gray-500 text-center">
  //         <p>
  //           Chat responses are AI generated and may be inaccurate.
  //         </p>
  //       </div>
  //     </div>

  //     {/* Right Section - Chat Interface */}
  //     <div style= {{ backgroundColor: '#c3a995' }} className="w-2/3 flex flex-col h-screen bg-blue-300">
  //       {/* Chat Messages */}
  //       <div
  //         ref={chatContainerRef}
  //         className=" flex-1 p-6 overflow-y-auto space-y-4"
  //       >
  //         <AnimatePresence>
  //           {messages.map((message, index) => (
  //             <motion.div
  //               key={message.timestamp}
  //               initial={{ opacity: 0, y: 20 }}
  //               animate={{ opacity: 1, y: 0 }}
  //               exit={{ opacity: 0, y: -20 }}
  //               className={`flex ${
  //                 message.sender === 'user' ? 'justify-end' : 'justify-start'
  //               }`}
  //             >
  //               <div
  //                 className={`max-w-[70%] p-4 rounded-2xl ${
  //                   message.sender === 'user'
  //                     ? 'bg-white text-black rounded-br-none'
  //                     : 'bg-gray-200 text-gray-800 rounded-bl-none'
  //                 }`}
  //               >
  //                 <p>{message.text}</p>
  //               </div>
  //             </motion.div>
  //           ))}
  //         </AnimatePresence>
          
  //         {isLoading && (
  //           <motion.div
  //             initial={{ opacity: 0 }}
  //             animate={{ opacity: 1 }}
  //             className="flex items-center space-x-2 text-gray-500"
  //           >
  //             <Loader className="w-5 h-5 animate-spin text-white" />
  //           </motion.div>
  //         )}
  //       </div>

  //       {/* Input Area */}
  //       <form
  //         onSubmit={handleSendMessage}
  //         className="p-6 bg-white border-t border-gray-200"
  //       >
  //         <div className="flex space-x-4">
  //           <input
  //             type="text"
  //             value={inputMessage}
  //             onInput={(e) => setInputMessage(e.target.value)}
  //             placeholder="Type your message..."
  //             className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
  //           />
  //           <button
  //             type="submit"
  //             className="px-4 py-4  text-white rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center space-x-2"
  //           >
  //             <ArrowUp className="w-6 h-6  text-black" />
  //           </button>
  //         </div>
  //       </form>
  //     </div>
  //   </div>
  // );
  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col md:flex-row">
      {/* Left Section - Talk Bubble */}
      <div
        style={{ backgroundColor: '#f3e7e3' }}
        className="w-full md:w-1/3 p-4 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 relative"
      >
  
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-24 md:mt-20"
        >
          <div className="bg-white text-black p-4 md:p-6 rounded-2xl md:ml-24 rounded-bl-none shadow-lg">
            <p className="text-base md:text-lg">
              {currentResponse || "Hey there! Send me a message to start chatting!"}
            </p>
          </div>
        </motion.div>
  
        <div className="mt-6 md:absolute md:bottom-5 text-xs text-center text-gray-500">
          <p>Chat responses are AI generated and may be inaccurate.</p>
        </div>
      </div>
  
      {/* Right Section - Chat Interface */}
      <div
        style={{ backgroundColor: '#c3a995' }}
        className="w-full md:w-2/3 flex flex-col h-[70vh] md:h-screen"
      >
        {/* Chat Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4"
        >
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.timestamp}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[70%] p-3 md:p-4 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-white text-black rounded-br-none'
                      : 'bg-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm md:text-base">{message.text}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
  
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-2 text-gray-500"
            >
              <Loader className="w-5 h-5 animate-spin text-white" />
            </motion.div>
          )}
        </div>
  
        {/* Input Area */}
        <form
          onSubmit={handleSendMessage}
          className="p-4 md:p-6 bg-white border-t border-gray-200"
        >
          <div className="flex space-x-2 md:space-x-4">
            <input
              type="text"
              value={inputMessage}
              onInput={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border text-gray-800 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
            />
            <button
              type="submit"
              className="p-3 md:p-4 text-white rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center"
            >
              <ArrowUp className="w-5 h-5 text-black" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
  
};

export default Chat;