import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RepoList, RepoDetail } from "@/pages";
import { FavoritesProvider } from "@/context";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RepoList />} />
          <Route path="/repo/:owner/:name" element={<RepoDetail />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;
