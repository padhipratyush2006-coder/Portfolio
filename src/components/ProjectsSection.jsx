import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Weather App",
    description:
      "A modern weather forecasting app that shows real-time temperature, humidity, and weather conditions by city using the OpenWeather API. Built with React and Tailwind CSS for a clean, responsive UI.",
    image: "src/assets/weather.png",
    tags: ["React", "API", "TailwindCSS"],
    demoUrl: "https://weather-app-bay-chi-56.vercel.app/",
    githubUrl: "https://github.com/padhipratyush2006-coder/Weather-apps",
  },
  {
    id: 2,
    title: "E-commerce",
    description:
      "An elegant online bookstore where users can browse, search, and purchase books by category. Includes cart management, filters, and wishlist features — built with React, Firebase, and Tailwind CSS.",
    image: "src/assets/e-commerce.png",
    tags: ["React", "Firebase", "TailwindCSS"],
    demoUrl: "https://e-commerce-seven-gules-70.vercel.app/",
    githubUrl: "https://github.com/padhipratyush2006-coder/e-commerce",
  },
  {
    id: 3,
    title: "Fruit-hub",
    description:
      "A fruit marketplace with interactive UI where users can browse fruits, view details, and see animations. Built with React and Tailwind CSS for a fast, modern UI experience.",
    image: "src/assets/fruit.png",
    tags: ["React", "Firebase", "TailwindCSS"],
    demoUrl: "https://y-eosin-six.vercel.app/",
    githubUrl: "https://github.com/padhipratyush2006-coder/Fruit-hub",
  },
];



export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> 
                    Featured <span className="text-primary"> Projects </span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my recent projects. Each project was carefully 
                    crafted with attentiop to detail, perfromance, and user experience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project,key) => (
                        <div 
                            key={key} 
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                        >
                            <div className="h-48 overflow-hidden">
                                <img src={project.image} alt={project.title} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold nb-1"> {project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4">
                                    {project.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        <a 
                                            href={project.demoUrl} 
                                            target="_blank"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"> 
                                            <ExternalLink size={20}/> 
                                        </a>
                                        <a 
                                            href={project.githubUrl}
                                            target="_blank" 
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"> 
                                            <Github size={20}/> 
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a 
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        target="_blank"
                        href="https://github.com/machadop1407"  /* use your own github link */
                    >
                        Check My Github <ArrowRight size={16}/>
                    </a>
                </div>
            </div>
        </section>
    );
};