import { AppProvider } from "@shopify/polaris";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Posts from "./pages/Posts";
import Media from "./pages/Media";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/media" element={<Media />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;