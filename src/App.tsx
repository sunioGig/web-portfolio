import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, SunIcon, MoonIcon, SKILLS, NAME, BIRTH_DATE, PROJECTS } from './constants.tsx';

// Header 
const Header = () => {
    const [age, setAge] = useState(0);
    useEffect(() => {
        const birthDate = new Date(BIRTH_DATE).getTime();
        const interval = setInterval(() => {
            const now = new Date().getTime();
            setAge((now - birthDate) / (1000 * 60 * 60 * 24 * 365.25));
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="flex flex-row justify-between items-center mb-16">
            <div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                    namaste, <span className="block">{NAME} here</span>
                </h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                    been here for {age.toFixed(9)} years
                </p>
            </div>
            <img 
                src="/thumbnails/12.jpg" 
                alt="Profile Avatar"
                className="w-24 h-24 rounded-full object-cover"
            />
        </header>
    );
};

//About 
const About = ({ onOpenBelieveModal }: { onOpenBelieveModal: () => void }) => (
    <section className="mb-16">
        <h2 className="text-2xl font-bold mb-4">about</h2>
        <div className="space-y-4 text-gray-800 dark:text-gray-300">
            <p>Web Developer with really good taste of designs, without using Figma😁</p>
            <p>i like technology and designing, always exploring new ways to improve.</p>
            <p>i write code and can do 99 pushups.</p>
            <p>
                <button 
                    onClick={onOpenBelieveModal} 
                    className="underline hover:text-blue-500 dark:hover:text-blue-400 font-medium"
                >
                    here are somethings i believe in
                </button>.
            </p>
        </div>
    </section>
);

//Skills 
const Skills = () => (
    <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">skills</h2>
        <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
                <div key={skill} className="bg-black dark:bg-white text-white dark:text-black rounded-md px-3 py-1 text-sm font-medium">
                    {skill}
                </div>
            ))}
        </div>
    </section>
);

// for the view toggle
const GridViewIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const ListViewIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>;

// project 
const Craft = () => {
    const [view, setView] = useState<'grid' | 'list'>('grid'); // Default view is grid

    return (
        <section>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">projects i have made</h2>
                {/* View toggle buttons - hidden on mobile (sm:) */}
                <div className="hidden sm:flex items-center gap-2">
                    <button onClick={() => setView('grid')} className={`p-2 rounded-md ${view === 'grid' ? 'bg-gray-200 dark:bg-gray-800' : ''}`} title="Grid View">
                        <GridViewIcon />
                    </button>
                    <button onClick={() => setView('list')} className={`p-2 rounded-md ${view === 'list' ? 'bg-gray-200 dark:bg-gray-800' : ''}`} title="List View">
                        <ListViewIcon />
                    </button>
                </div>
            </div>

            {/* Project Thumbnails */}
            <div className={`grid ${view === 'grid' ? 'sm:grid-cols-2' : 'sm:grid-cols-1'} gap-6`}>
                {PROJECTS.map((project) => (
                    <a
                        key={project.title}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block w-full overflow-hidden rounded-xl shadow-md dark:shadow-none"
                    >
                        {/* The thumbnail image with hover effect */}
                        <img
                            src={project.imageSrc}
                            alt={project.title}
                            className="aspect-video w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                        />
                        
                        {/* The link overlay that appears on hover */}
                        <div className="absolute bottom-3 left-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <div className="bg-black/50 text-white text-sm px-2 py-1 rounded-md backdrop-blur-sm">
                                {project.link.replace('https://', '')}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

// Modal component
const BeliefsModal = ({ onClose }: { onClose: () => void }) => {
    // closing the modal with the Esc key
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        // The semi-transparent backdrop
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={onClose} // Close modal if backdrop is clicked
        >
            {/* The modal content */}
            <div 
                className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-lg p-8 relative"
                onClick={(e) => e.stopPropagation()} // this is to avoid clicks inside the modal from closing it
            >
                {/* The close button */}
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                    title="Close"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                <h3 className="text-2xl font-bold mb-6">Things I Believe In</h3>
                
                <ul className="space-y-3 list-disc list-inside text-gray-700 dark:text-gray-300">
                    <li>simplicity is the goal, clean, intuitive design is paramount</li>
                    <li>everyone should achieve an calm nature </li>
                    <li>people must run 🏃‍➡️🏃‍♀️ as long as their age in KM  </li>
                    <li>never stop learning, the moment we're comfortable is the moment we stop growing</li>
                    <li>being highly good at something is must, it can be anything either academically, physically, skill wise or any craft</li>
                    <li>learn Espanol(Subeme La Radio) 🙏</li>
                </ul>
            </div>
        </div>
    );
};


//Social Navigation 
const SocialNav = ({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) => {
    const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    return (
        <footer className="fixed bottom-0 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 w-full sm:w-auto">
            <nav className="flex items-center justify-center space-x-2 bg-white/70 dark:bg-black/50 backdrop-blur-md p-2 sm:rounded-full border-t sm:border border-gray-200 dark:border-gray-800 shadow-lg">
                {NAV_ITEMS.map((item) => (
                    <a key={item.name} href={item.href} title={item.name} onClick={item.name === 'Home' ? scrollToTop : undefined} target={item.name === 'Home' ? '_self' : '_blank'} rel="noopener noreferrer" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                        {item.icon}
                    </a>
                ))}
                <button onClick={toggleTheme} title="Toggle Theme" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
            </nav>
        </footer>
    );
};

//Main App Component
const App = () => {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
    const [isModalOpen, setIsModalOpen] = useState(false);
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

    const lightBgStyle = { backgroundImage: `linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px)`, backgroundSize: "32px 32px", WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)", maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)" };
    const darkBgStyle = {
      background: "#000000",
      backgroundImage: `
        radial-gradient(circle, rgba(255, 255, 255, 0.2) 1.5px, transparent 1.5px)
      `,
      backgroundSize: "30px 30px",
      backgroundPosition: "0 0",
};

    return (
        <div className="min-h-screen w-full bg-[#f9fafb] dark:bg-[#0f172a] relative text-black dark:text-white font-sans transition-colors duration-300">
            <div className="absolute inset-0 z-0" style={theme === 'light' ? lightBgStyle : darkBgStyle} />
            <div className="relative z-10">
                <main className="container mx-auto max-w-3xl px-6 py-12 md:py-20">
                    <Header />
                    <About onOpenBelieveModal={() => setIsModalOpen(true)} />
                    <Skills />
                    <Craft />
                </main>
                <SocialNav theme={theme} toggleTheme={toggleTheme} />
                {isModalOpen && <BeliefsModal onClose={() => setIsModalOpen(false)} />}
            </div>
        </div>
    );
};

export default App;