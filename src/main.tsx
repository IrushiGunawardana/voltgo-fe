import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { setupMockApi } from "./mocks/mockApi";

if (import.meta.env.VITE_USE_MOCK_API !== "false") {
  setupMockApi();
}

createRoot(document.getElementById("root")!).render(<App />);
