import StatsCard from "../components/StatsCard"
import UploadCard from "../components/UploadCard"
import GraphCard from "../components/GraphCard"

export default function Dashboard(){

return(

<div className="p-8">

<h1 className="text-3xl font-bold mb-8">
AI Research Paper Analyzer
</h1>

<div className="grid grid-cols-3 gap-6">

<StatsCard title="Papers Analyzed" value="124"/>
<StatsCard title="Research Gaps" value="18"/>
<StatsCard title="Graph Nodes" value="892"/>

</div>

<div className="grid grid-cols-2 gap-6 mt-8">

<UploadCard/>
<GraphCard/>

</div>

</div>

)

}