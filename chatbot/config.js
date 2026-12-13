// Chatbot endpoint: the AWS Lambda Function URL printed by scripts/deploy.sh
// in the portfolio-chatbot project.
const PRODUCTION_ENDPOINT = "https://daeinbikrjnxfhg6udpcihgj6a0gkcss.lambda-url.us-east-1.on.aws/";

// Add ?chat=local to the page URL to use the local dev server
// (node local/dev-server.mjs) instead of the live one.
export const CHAT_ENDPOINT = new URLSearchParams(location.search).get("chat") === "local"
  ? "http://localhost:8787"
  : PRODUCTION_ENDPOINT;

export const SUGGESTIONS = [
  "What does Prithvi work on?",
  "Tell me about the Aventusoft role",
  "Which project is the most impressive?",
  "Is Prithvi open to relocation?",
];
