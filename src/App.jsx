
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import ArrayPage from "./pages/ArrayPage"
import StackPage from "./pages/StackPage"
import SortingPage from "./pages/SortingPage"
import Quiz from "./pages/Quiz"
import About from "./pages/About"
import TopicsPage from "./pages/TopicsPage"
import QueuePage from "./pages/QueuePage"
import LinkedListPage from "./pages/LinkedListPage"
import TreePage from "./pages/TreePage"
import GraphPage from "./pages/GraphPage"

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#020617",
          minHeight: "100vh",
        }}
      >
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/array"
            element={<ArrayPage />}
          />

          <Route
            path="/stack"
            element={<StackPage />}
          />

          <Route
            path="/sorting"
            element={<SortingPage />}
          />
          <Route path="/queue" element={<QueuePage />} />
          <Route
            path="/linkedlist"
            element={<LinkedListPage />}
          />
          <Route
            path="/Tree"
            element={<TreePage />}
          />
          <Route
            path="/Graph"
            element={<GraphPage />}
          />

          <Route
            path="/quiz"
            element={<Quiz />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route path="/topics" element={<TopicsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App

