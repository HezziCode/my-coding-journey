export default function Projects() {
    return (
        <section id="projects" className="py-24 px-8 max-w-7xl mx-auto w-full">
            <div className="flex items-end gap-8 mb-16">
                <h2 className="text-4xl md:text-5xl font-bold font-sans">
                    FEATURED<br />PROJECTS
                </h2>
                <div className="flex-1 border-b border-gray-500 mb-2 relative">
                    <div className="absolute right-0 bottom-0 w-2 h-2 border-r border-b border-gray-500 transform rotate-45 translate-x-1/2 translate-y-1/2"></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {/* Project Info Column */}
                <div className="md:col-span-3 flex flex-col justify-between">
                    <div>
                        <p className="text-xs text-gray-500 mb-1">Project</p>
                        <h3 className="text-xl font-medium">IndusGame</h3>
                    </div>
                </div>

                {/* Project Image Column */}
                <div className="md:col-span-6 rounded-2xl bg-[#1c1c1c] aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
                        alt="IndusGame Preview"
                        className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity"
                    />
                </div>

                {/* Project Details Column */}
                <div className="md:col-span-3 flex flex-col gap-8">
                    <div>
                        <p className="text-xs text-gray-500 mb-1">Description</p>
                        <p className="text-sm font-medium">Gaming Website</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-3">Role</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-2 bg-[#1c1c1c] text-xs rounded-md">Webflow Development</span>
                            <span className="px-3 py-2 bg-[#1c1c1c] text-xs rounded-md">Responsive</span>
                            <span className="px-3 py-2 bg-[#1c1c1c] text-xs rounded-md">Motion</span>
                            <span className="px-3 py-2 bg-[#1c1c1c] text-xs rounded-md">Figma To Webflow</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
