import Hero from "../components/sections/Hero/Hero";
import About from "../components/sections/About/About";
import Projects from "../components/sections/Projects/Projects";
import Skills from "../components/sections/Skills/Skills";
import Journey from "../components/sections/Journey/Journey";
import Experience from "../components/sections/Experience/Experience";
import Achievements from "../components/sections/Achievements/Achievements";
import Contact from "../components/sections/Contact/Contact";

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Journey />
            <Achievements />
            <Contact />
        </div>
    );
};

export default Home;
