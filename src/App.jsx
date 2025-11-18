import { useState } from "react";

const quoteData = [
  { text: "“The purpose of our lives is to be happy.”", author: "Dalai Lama" },
  {
    text: "“Life is what happens when you’re busy making other plans.”",
    author: "John Lennon",
  },
  { text: "“Get busy living or get busy dying.”", author: "Stephen King" },
  {
    text: "“You only live once, but if you do it right, once is enough.”",
    author: "Mae West",
  },
  {
    text: "“Many of life’s failures are people who did not realize how close they were to success when they gave up.”",
    author: "Thomas A. Edison",
  },
];

const getRandomIndex = () => Math.floor(Math.random() * quoteData.length);

const QuoteBox = ({ quote, handleNewQuote }) => (
  <div id="quote-box">
    <p id="text">{quote.text}</p>
    <h2 id="author">- {quote.author}</h2>

    <div className="actions">
      <button id="new-quote" onClick={handleNewQuote}>
        New Quote
      </button>

      <a
        id="tweet-quote"
        href="https://twitter.com/intent/tweet"
        target="_blank"
        rel="noopener noreferrer"
      >
        Tweet
      </a>
    </div>
  </div>
);

export default function App() {
  const [quote, setQuote] = useState(quoteData[getRandomIndex()]);

  const quoteHandler = () => {
    setQuote(quoteData[getRandomIndex()]);
  };

  return (
    <div className="main">
      <QuoteBox quote={quote} handleNewQuote={quoteHandler} />
    </div>
  );
}
