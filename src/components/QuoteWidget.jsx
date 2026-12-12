import { useState, useEffect, memo } from 'react';
import { config } from '../config/appConfig';

export const QuoteWidget = memo(() => {
  const [quote, setQuote] = useState({ text: 'Loading operations quote...', author: 'System' });

  useEffect(() => {
    let isMounted = true;
    async function fetchQuote() {
      try {
        const res = await fetch(config.quoteApi);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (isMounted) setQuote({ text: data.quote, author: data.author });
      } catch {
        if (isMounted) setQuote({ text: 'Efficiency is doing things right; effectiveness is doing the right things.', author: 'Peter Drucker' });
      }
    }
    fetchQuote();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="card" style={{ padding: '16px 24px', marginBottom: '24px' }}>
      <div style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{quote.text}"</div>
      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: '4px' }}>- {quote.author}</div>
    </div>
  );
});