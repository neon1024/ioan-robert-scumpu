import Footer from "../components/Footer/Footer";
import Contact from "./components/Contact";
import { ContactPageContainer } from "./styles";

export default function ContactPage() {
    return (
        <ContactPageContainer>
            <Contact />
            <Footer />
        </ContactPageContainer>
    );
}
