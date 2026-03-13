import { BrowserRouter, Routes, Route } from "react-router-dom"

import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import Papers from "./pages/Papers"
import KnowledgeGraph from "./pages/KnowledgeGraph"
import Analytics from "./pages/Analytics"

function App() {

  return (

    <BrowserRouter>

      <div className="flex h-screen bg-gray-100">

        <Sidebar/>

        <div className="flex-1">

          <Routes>

            <Route path="/" element={<Dashboard/>} />
            <Route path="/papers" element={<Papers/>} />
            <Route path="/graph" element={<KnowledgeGraph/>} />
            <Route path="/analytics" element={<Analytics/>} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )
}

export default App