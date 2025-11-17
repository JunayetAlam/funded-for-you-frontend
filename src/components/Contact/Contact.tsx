import SectionTitle from "../Global/SectionTitle"
import LinearBorder from "../Global/LinearBorder"
import ContactForm from "./ContactForm"

export default function Contact() {


    return (
        <div className="w-full max-w-2xl  pb-20 md:pb-30 mx-auto">
            <LinearBorder
                className2="rounded-xl "
                className="rounded-xl "
            >
                <div className="p-4 md:p-8 space-y-12">

                    {/* Header */}
                    <SectionTitle
                        title="Contact"
                        subtitle=" Use the form below or select Contact Support to be paired with our Support team."
                    />
                    <ContactForm />

                </div>
            </LinearBorder>
        </div>
    )
}