

export default function Learnage() {
    return(
        <section className="h-screen bg-gray-100 flex gap-4">
            <div className="bg-purple-300 p-8 h-64 w-76 rounded-4xl flex flex-col justify-between text-blue-950">
                <div className="flex gap-4">
                    <img src="palette.svg" alt="palette"/>
                    <p>Design</p>
                </div>
            <div>
                <h2 className="text-4xl font-bold">Figma</h2> 
                <p>8 hours ago</p>
            </div>
            </div>
             <div className="bg-amber-200 p-8 h-64 w-76 rounded-4xl flex flex-col justify-between text-blue-950">
                <div className="flex gap-4">
                    <img src="palette.svg" alt="palette"/>
                    <p>Design</p>
                </div>
            <div>
                <h2 className="text-4xl font-bold">Python</h2> 
                <p>2 days ago</p>
            </div>
            </div>
             <div className="bg-red-400 p-8 h-64 w-76 rounded-4xl flex flex-col justify-between text-blue-950">
                <div className="flex gap-4">
                    <img src="palette.svg" alt="palette"/>
                    <p>Design</p>
                </div>
            <div>
                <h2 className="text-4xl font-bold">Sketch</h2> 
                <p>6 hours ago</p>
            </div>
            </div>
        </section>
        
    )
}