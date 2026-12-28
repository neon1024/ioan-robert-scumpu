import Footer from "../components/Footer/Footer";

import { HomeContainer } from "./styles";

import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Expertise from "./components/Expertise/Expertise";
import Hero from "./components/Hero/Hero";
import SelectedProjects from "./components/SelectedProjects/SelectedProjects";

export default function Home() {
    return (
        <HomeContainer>
            <Hero />
            <About />
            <SelectedProjects />
            <Expertise />
            <Experience />
            <Contact />
            <Footer />
        </HomeContainer>
    );
}
