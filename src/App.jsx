import { BrowserRouter, Routes } from "react-router-dom";
import { Route } from "react-router";
import Layout from "./components/Layout";
import TasksPage from "./pages/TaskPage";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
