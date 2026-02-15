import quotes from "../quotes.json";

export default {
  async fetch() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    return new Response(JSON.stringify(quote), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};
