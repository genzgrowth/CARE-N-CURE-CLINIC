import { Stethoscope, Activity, FileText, HeartPulse, UserCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services | CARE 'N' CURE CLINIC & DIAGNOSTICS",
    description: "Comprehensive healthcare and diagnostic solutions in ECIL including General Consultation, Blood Tests, and Preventive Care.",
};

const services = [
    {
        id: "consultation",
        title: "General Medical Consultation",
        description: "Expert medical advice and thorough consultation for various acute and chronic health conditions by our experienced doctors.",
        icon: <Stethoscope className="h-8 w-8 text-primary" />,
        benefits: ["Thorough physical examinations", "Personalized treatment plans", "Follow-up care", "Chronic disease management"]
    },
    {
        id: "blood-tests",
        title: "Blood Tests & Pathology",
        description: "A comprehensive range of blood tests using advanced diagnostic equipment to ensure accurate and reliable results.",
        icon: <Activity className="h-8 w-8 text-primary" />,
        benefits: ["Routine blood work", "Lipid profiles", "Thyroid function tests", "Diabetes screening"]
    },
    {
        id: "diagnostic-services",
        title: "Diagnostic Services",
        description: "Accurate and timely diagnostic reports you can trust to help you and your doctor make informed healthcare decisions.",
        icon: <FileText className="h-8 w-8 text-primary" />,
        benefits: ["Fast turnaround time", "High accuracy rates", "Clear reporting", "Digital access to reports"]
    },
    {
        id: "health-checkups",
        title: "Complete Health Checkups",
        description: "Routine and specialized health checkup packages tailored to different age groups and specific medical requirements.",
        icon: <HeartPulse className="h-8 w-8 text-primary" />,
        benefits: ["Annual wellness visits", "Executive health screening", "Pre-employment checkups", "Senior citizen packages"]
    },
    {
        id: "preventive-care",
        title: "Preventive Care",
        description: "Proactive guidance and care plans focused on preventing illnesses before they occur and maintaining optimal health.",
        icon: <UserCheck className="h-8 w-8 text-primary" />,
        benefits: ["Vaccinations & immunizations", "Lifestyle counseling", "Dietary advice", "Risk assessment"]
    }
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary pt-16 pb-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
                    <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                        Comprehensive healthcare and diagnostic solutions tailored to your needs under one roof.
                    </p>
                </div>
            </section>

            {/* Services List */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-5xl mx-auto space-y-8">
                        {services.map((service, index) => (
                            <div key={service.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                                    <div className="h-16 w-16 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                        {service.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h2>
                                        <p className="text-lg text-gray-700 mb-6">{service.description}</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {service.benefits.map((benefit, i) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                                                    <span className="text-gray-600 font-medium">{benefit}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Need more information?</h3>
                        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-8 py-3 text-base font-medium text-white shadow hover:bg-green-700 transition-colors">
                            Contact our clinic <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
