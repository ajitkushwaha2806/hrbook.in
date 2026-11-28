import Template from "@/components/global/template";
import ContactForm from "@/components/global/contact-form";
import { CONTACT_PAGE_DATA } from "@/constants/policies";

export const metadata = {
    title: "Contact Us | HRBook",
    description: "Get in touch with the HRBook team for support, sales, or partnerships.",
};

export default function ContactPage() {
    return (
        <div>
            <Template
                title="Contact Us"
                heading="We'd love to hear from you"
                description="Whether you have a question about attendance, payroll, pricing, or want a live demo, our team is ready to help."
                infoData={CONTACT_PAGE_DATA.infoData}
                contactData={CONTACT_PAGE_DATA.contactData}
            />
            <div className="px-4 pb-20 -mt-10 bg-zinc-50 dark:bg-[#0A0A0A]">
                <ContactForm />
            </div>
        </div>
    );
}
