import { useState } from "react"
import axios from "axios"

export default function UploadCard(){

const [file,setFile] = useState<File | null>(null)

const uploadPaper = async () => {

if(!file) return alert("Select a PDF")

const formData = new FormData()
formData.append("file",file)

await axios.post("http://localhost:8000/upload",formData)

alert("Paper uploaded successfully")

}

return(

<div className="p-6 bg-white rounded-2xl shadow-md">

<h3 className="text-xl font-semibold mb-4">
Upload Research Paper
</h3>

<input
type="file"
accept="application/pdf"
onChange={(e)=>setFile(e.target.files?.[0] || null)}
/>

<button
onClick={uploadPaper}
className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">

Analyze Paper

</button>

</div>

)

}