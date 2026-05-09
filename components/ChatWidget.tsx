'use client';

import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "We're away right now, but we'll get back to you as soon as we can." }
  ]);
  const [input, setInput] = useState('');

  const sendMsg = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, {
        from: 'bot',
        text: 'Thanks for your message! Our team will get back to you shortly.'
      }]);
    }, 900);
  };

  return (
    <>
      {/* Chat Box */}
      {isOpen && (
        <div style={styles.box}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.logo}>CBM</div>
            <span style={styles.headerTitle}>CBM Facilities Group</span>
            <button style={styles.closeBtn} onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div style={styles.messages}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: msg.from === 'user' ? 'row-reverse' : 'row', gap: 10 }}>
                {msg.from === 'bot' && <div style={styles.logo}>CBM</div>}
                <div style={msg.from === 'user' ? styles.userBubble : styles.botBubble}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={styles.inputArea}>
            <input
              style={styles.input}
              placeholder="Ask me anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMsg()}
            />
            <button style={styles.attachBtn} title="Attach">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.41 17.41A2 2 0 116.59 14.6l8.49-8.48"
                  stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button style={styles.sendBtn} onClick={sendMsg}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button style={styles.toggleBtn} onClick={() => setIsOpen(prev => !prev)} aria-label="Toggle chat">
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <line x1="5" y1="5" x2="19" y2="19" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="19" y1="5" x2="5" y2="19" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M2 5a3 3 0 013-3h14a3 3 0 013 3v10a3 3 0 01-3 3H7l-4 4V5z" fill="white"/>
            <rect x="6" y="8" width="12" height="2" rx="1" fill="#1a4b9c"/>
            <rect x="6" y="12" width="8" height="2" rx="1" fill="#1a4b9c"/>
          </svg>
        )}
      </button>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 480px) {
          .cbm-box-mobile {
            right: 0 !important;
            left: 0 !important;
            bottom: 0 !important;
            width: 100% !important;
            border-radius: 20px 20px 0 0 !important;
            max-height: 80vh !important;
          }
        }
      `}</style>
    </>
  );
}
const styles = {
  toggleBtn: {
    position: 'fixed' as const, bottom: 24, right: 24,
    width: 60, height: 60, borderRadius: '50%',
    background: '#1a4b9c', border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(0,0,0,0.28)', zIndex: 9999,
  },
  box: {
    position: 'fixed' as const, bottom: 96, right: 24,
    width: 'min(360px, calc(100vw - 32px))',
    maxHeight: '520px', background: '#fff',
    borderRadius: 16, boxShadow: '0 8px 40px rgba(0,0,0,0.22)',
    display: 'flex', flexDirection: 'column' as const,
    zIndex: 9998, overflow: 'hidden' as const,
  },
  header: {
    background: '#1a4b9c', color: '#fff',
    padding: '14px 16px', display: 'flex',
    alignItems: 'center', gap: 12,
  },
  headerTitle: { fontSize: 15, fontWeight: 600, flex: 1 },
  logo: {
    width: 40, height: 40, borderRadius: '50%',
    background: '#2d6e2a', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    fontSize: 9, fontWeight: 700, color: '#fff',
    flexShrink: 0,
  },
  closeBtn: {
    background: 'none', border: 'none', color: '#fff',
    fontSize: 18, cursor: 'pointer',
  },
  messages: {
    flex: 1, overflowY: 'auto' as const, padding: 16,
    display: 'flex', flexDirection: 'column' as const, gap: 12,
    minHeight: 200, maxHeight: 340,
  },
  botBubble: {
    background: '#f2f3f5', borderRadius: '0 12px 12px 12px',
    padding: '10px 14px', fontSize: 14, color: '#333',
    lineHeight: 1.5, maxWidth: '85%',
  },
  userBubble: {
    background: '#1a4b9c', color: '#fff',
    borderRadius: '12px 0 12px 12px',
    padding: '10px 14px', fontSize: 14,
    lineHeight: 1.5, maxWidth: '85%',
  },
  inputArea: {
    padding: '12px 14px', borderTop: '1px solid #eee',
    display: 'flex', alignItems: 'center', gap: 8,
  },
  input: {
    flex: 1, border: '1.5px solid #e0e0e0',
    borderRadius: 24, padding: '9px 16px',
    fontSize: 14, outline: 'none', background: '#fafafa',
  },
  attachBtn: {
    background: 'none', border: 'none',
    cursor: 'pointer', padding: 6,
    display: 'flex', alignItems: 'center',
  },
  sendBtn: {
    background: '#1a4b9c', border: 'none',
    width: 36, height: 36, borderRadius: '50%',
    cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
  },
} as const;