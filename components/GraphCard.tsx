import ForceGraph2D from "react-force-graph-2d"

export default function GraphCard(){

const data = {
nodes:[
{id:"Paper A"},
{id:"Method B"},
{id:"Dataset C"}
],
links:[
{source:"Paper A",target:"Method B"},
{source:"Paper A",target:"Dataset C"}
]
}

return(

<div className="p-6 bg-white rounded-2xl shadow-md">

<h3 className="text-xl font-semibold mb-4">
Knowledge Graph
</h3>

<div className="h-64">

<ForceGraph2D graphData={data}/>

</div>

</div>

)

}