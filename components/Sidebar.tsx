import { Link } from "react-router-dom"
import { FileText, Brain, BarChart } from "lucide-react"

export default function Sidebar(){

return(

<div className="w-64 bg-gray-900 text-white p-6 shadow-xl">

<h1 className="text-xl font-bold mb-10">
Research Analyzer
</h1>

<ul className="space-y-6">

<Link to="/" className="flex gap-3 hover:text-blue-400 transition">
<FileText size={20}/>
Dashboard
</Link>

<Link to="/papers" className="flex gap-3 hover:text-blue-400 transition">
<FileText size={20}/>
Papers
</Link>

<Link to="/graph" className="flex gap-3 hover:text-blue-400 transition">
<Brain size={20}/>
Knowledge Graph
</Link>

<Link to="/analytics" className="flex gap-3 hover:text-blue-400 transition">
<BarChart size={20}/>
Analytics
</Link>

</ul>

</div>

)

}