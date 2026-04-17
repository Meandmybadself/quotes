import quotes from "../quotes.json";

const randomQuote = () => quotes[Math.floor(Math.random() * quotes.length)];

export default {
  async fetch(request) {
    const maxlength = new URL(request.url).searchParams.get("maxlength");
    let quote = randomQuote();

    if (maxlength !== null) {
      const max = parseInt(maxlength, 10);
      while (quote.text.length > max) {
        quote = randomQuote();
      }
    }

    return new Response(JSON.stringify(quote), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};
