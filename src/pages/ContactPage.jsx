import ContactForm from "../components/ContactForm";
import Container from "../components/Container";
import HeaderNav from "../components/HeaderNav";

function ContactPage() {
    return (
        <div>
            <HeaderNav />
            <Container>
                <h1>Contact page</h1>
                <ContactForm />
            </Container>
        </div>
    )
}

export default ContactPage;