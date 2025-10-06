import React, { useState } from "react";
import {
    Banner, BannerImage, BannerTitle, BannerText,
    FormSection, FormContainer, FormTitle, Label, Input, Textarea, SubmitButton,
    InfoSection, InfoTitle, Address,
    Footer, ReachUsButton
} from "./styles";

function ContactUs() {
    const [navActive, setNavActive] = useState(false);

    const toggleNavbar = () => setNavActive((prev) => !prev);

    return (
        <>
            {/* Header removed */}

            <Banner>
                <BannerImage
                    src="https://media.geeksforgeeks.org/wp-content/uploads/20230822131732/images.png"
                    alt="Welcome to our Contact Us page"
                />
                <BannerTitle>Get in Touch With Us</BannerTitle>
                <BannerText>
                    We're here to answer any questions you may have.
                </BannerText>
            </Banner>
            <FormSection>
                <FormContainer>
                    <FormTitle>Your Details</FormTitle>
                    <form>
                        <Label htmlFor="name">Name:</Label>
                        <Input type="text" id="name" required />

                        <Label htmlFor="email">Email:</Label>
                        <Input type="email" id="email" required />

                        <Label htmlFor="phone">Phone:</Label>
                        <Input type="tel" id="phone" />

                        <Label htmlFor="message">Message:</Label>
                        <Textarea id="message" rows="4" required />

                        <SubmitButton type="submit">Submit</SubmitButton>
                    </form>
                </FormContainer>
            </FormSection>
            <InfoSection>
                <InfoTitle>Contact Information</InfoTitle>
                <Address>
                    ShubhGreetings<br />
                    Goner Mod<br />
                    Jaipur, 302022<br />
                    Phone: <a href="tel:1234567890">123-456-7890</a><br />
                    Email: <a href="mailto:info@example.com">developer.rajesh01@gmail.com</a>
                </Address>
            </InfoSection>
            <Footer>
                &copy; 2025 Your ShubhGreetings. All rights reserved.
            </Footer>
        </>
    );
}


export default ContactUs;
