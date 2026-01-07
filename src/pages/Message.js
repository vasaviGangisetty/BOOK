import React, { useState, useEffect } from 'react';
import './Message.css';

export default function Message() {
  const [conversations, setConversations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isComposing, setIsComposing] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [formData, setFormData] = useState({
    from: '', // Your username
    to: '',   // Recipient
    subject: '',
    message: '',
  });

  // Fetch messages from backend
  const fetchMessages = async () => {
    if (!formData.from) return; // Require username
    try {
      const res = await fetch(`http://localhost:5000/messages/${formData.from}`);
      const data = await res.json();
      if (data.success) {
        setConversations(data.messages);
        if (!selectedId && data.messages.length > 0) setSelectedId(data.messages[0].id);
      } else {
        console.error("Error fetching messages:", data.message);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      alert("Error connecting to server");
    }
  };

  useEffect(() => {
    fetchMessages();
    // eslint-disable-next-line
  }, [formData.from]);

  const selectedMessage = conversations.find(msg => msg.id === selectedId);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send a new message
  const handleSendNew = async () => {
    if (!formData.from || !formData.to || !formData.message) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from_username: formData.from,
          to_username: formData.to,
          subject: formData.subject || '',
          message: formData.message,
          direction: "sent",
        }),
      });
      const result = await res.json();
      if (result.success) {
        alert("Message sent successfully!");
        setFormData({ ...formData, to: '', subject: '', message: '' });
        setIsComposing(false);
        fetchMessages();
      } else {
        alert("Error sending message: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  // Send a reply
  const handleSendReply = async () => {
    if (!replyText || !selectedMessage) return;

    const recipient = selectedMessage.direction === 'sent'
      ? selectedMessage.to_username
      : selectedMessage.from_username;

    try {
      const res = await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from_username: formData.from,
          to_username: recipient,
          subject: `Re: ${selectedMessage.subject || ''}`,
          message: replyText,
          direction: "sent",
        }),
      });
      const result = await res.json();
      if (result.success) {
        alert("Reply sent successfully!");
        setReplyText('');
        setShowReplyBox(false);
        fetchMessages();
      } else {
        alert("Error sending reply: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="message-container">
      <aside className="message-sidebar">
        {conversations.map(msg => (
          <div
            key={msg.id}
            className={`message-preview ${msg.id === selectedId ? 'active' : ''}`}
            onClick={() => {
              setSelectedId(msg.id);
              setIsComposing(false);
              setShowReplyBox(false);
            }}
          >
            <div className="message-name">
              {msg.direction === 'sent'
                ? `To: ${msg.to_username}`
                : `From: ${msg.from_username}`}
            </div>
            <div className="message-subject">{msg.subject}</div>
            <div className="message-snippet">{msg.message.slice(0, 30)}...</div>
            <div className="message-time">
              {new Date(msg.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </aside>

      <main className="message-main">
        <div className="message-header">
          <h2>Messages & Connections</h2>
          <button
            className="new-btn"
            onClick={() => {
              setIsComposing(true);
              setShowReplyBox(false);
            }}
          >
            New Message
          </button>
        </div>

        {isComposing ? (
          <div className="compose-form">
            <label>
              From (Your Username)*
              <input
                name="from"
                value={formData.from}
                onChange={handleInputChange}
                placeholder="Your username"
              />
            </label>
            <label>
              To (Recipient Username)*
              <input
                name="to"
                value={formData.to}
                onChange={handleInputChange}
                placeholder="Recipient username"
              />
            </label>
            <label>
              Subject
              <input
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Message subject"
              />
            </label>
            <label>
              Message*
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Type your message here..."
              />
            </label>
            <div className="form-actions">
              <button className="send-btn" onClick={handleSendNew}>
                Send Message
              </button>
              <button
                className="cancel-btn"
                onClick={() => setIsComposing(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : selectedMessage ? (
          <div className="message-content">
            <div className="message-from">
              {selectedMessage.direction === 'sent'
                ? `To: ${selectedMessage.to_username}`
                : `From: ${selectedMessage.from_username}`}
            </div>
            <div className="message-subject">
              {selectedMessage.subject} ·{' '}
              {new Date(selectedMessage.timestamp).toLocaleString()}
            </div>
            <div className="message-body">{selectedMessage.message}</div>
            <button
              className="reply-btn"
              onClick={() => setShowReplyBox(true)}
            >
              Reply
            </button>

            {showReplyBox && (
              <div className="reply-box">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${
                    selectedMessage.direction === 'sent'
                      ? selectedMessage.to_username
                      : selectedMessage.from_username
                  }...`}
                />
                <div className="form-actions">
                  <button className="send-btn" onClick={handleSendReply}>
                    Send Reply
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setShowReplyBox(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>No messages available</div>
        )}
      </main>
    </div>
  );
}
