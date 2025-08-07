import { useState, useRef, useEffect } from 'react';

export const Task = () => {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! I’m PlivoBot 🤖. Ask me anything!' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { from: 'user', text: input };
    const botReply = {
      from: 'bot',
      text: `You said: "${input}". I’m just a placeholder for now 🤖`
    };

    setMessages(prev => [...prev, userMessage, botReply]);
    setInput('');
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chatgpt-page">
      <header className="chatgpt-header">
        <h1>Plivo Chat</h1>
      </header>

      <main className="chatgpt-main">
        {messages.map((msg, i) => (
          <div key={i} className={`chatgpt-msg ${msg.from}`}>
            <div className="chatgpt-bubble">{msg.text}</div>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </main>

      <div className="chatgpt-input-form">
        <textarea
          placeholder="Ask PlivoBot anything..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && !e.shiftKey && handleSubmit(e)}
          rows="1"
        />
        <button onClick={handleSubmit}>→</button>
      </div>
    </div>
  );
};

export default Task;