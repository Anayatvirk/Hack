import { motion } from "framer-motion"

interface Props{
title:string
value:string
}

export default function StatsCard({title,value}:Props){

return(

<motion.div
whileHover={{scale:1.05}}
className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">

<h3 className="text-gray-500 text-sm">
{title}
</h3>

<p className="text-3xl font-bold mt-2 text-blue-600">
{value}
</p>

</motion.div>

)

}