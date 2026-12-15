import { useEffect, useState } from "react";

const fallbackQuote = {
  quote: "Konsistensi kecil setiap hari menghasilkan perubahan besar.",
  author: "My Consistent",
};

function QuoteCard() {
  const [quote, setQuote] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isMounted = true;

    async function fetchQuote() {
      try {
        const response = await fetch("https://dummyjson.com/quotes?limit=5");
        if (!response.ok) throw new Error("API tidak tersedia");

        const data = await response.json();
        if (!data.quotes?.length) throw new Error("Data kutipan kosong");

        const randomQuote = data.quotes[Math.floor(Math.random() * data.quotes.length)];
        if (isMounted) {
          setQuote(randomQuote);
          setStatus("success");
        }
      } catch {
        if (isMounted) setStatus("error");
      }
    }

    fetchQuote();
    return () => {
      isMounted = false;
    };
  }, []);

  if (status === "loading") {
    return <article className="quote-card"><span className="status-pill">Memuat kutipan...</span></article>;
  }

  const displayedQuote = status === "success" ? quote : fallbackQuote;

  return (
    <article className="quote-card">
      <span className="status-pill">Kutipan motivasi</span>
      {status === "error" && <small className="quote-error">Kutipan daring tidak tersedia, memakai kutipan alternatif.</small>}
      <blockquote>“{displayedQuote.quote}”</blockquote>
      <cite>— {displayedQuote.author}</cite>
    </article>
  );
}

export default QuoteCard;
