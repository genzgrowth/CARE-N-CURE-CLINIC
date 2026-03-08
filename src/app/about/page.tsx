import { ShieldCheck, HeartPulse, UserCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About | CARE 'N' CURE CLINIC & DIAGNOSTICS",
    description: "Learn more about CARE 'N' CURE CLINIC & DIAGNOSTICS, providing reliable medical consultation and diagnostic services to patients in ECIL and surrounding areas.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary pt-16 pb-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Our Clinic</h1>
                    <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                        Committed to your health and well-being with compassionate care and accurate diagnostics.
                    </p>
                </div>
            </section>

            {/* Clinic Overview & Mission */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Clinic Overview</h2>
                                <div className="space-y-4 text-gray-700 text-lg">
                                    <p>
                                        <strong>CARE &apos;N&apos; CURE CLINIC &amp; DIAGNOSTICS</strong> is a trusted healthcare facility located in ECIL, Secunderabad. We provide reliable medical consultation and comprehensive diagnostic services to patients in our community and surrounding areas.
                                    </p>
                                    <p>
                                        Our facility is equipped with modern diagnostic tools and staffed by experienced medical professionals dedicated to delivering accurate reports and quality patient care.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <HeartPulse className="h-8 w-8 text-primary" />
                                    <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                                </div>
                                <p className="text-gray-700 text-lg italic">
                                    &quot;To provide affordable and accurate healthcare services with compassionate care, putting our patients first in everything we do.&quot;
                                </p>
                            </div>
                        </div>

                        {/* Highlights */}
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Sets Us Apart</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-gray-50 p-8 rounded-2xl text-center border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                    <UserCheck className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Experienced Doctors</h3>
                                <p className="text-text-muted">Our team consists of highly qualified and caring medical professionals with years of experience.</p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-2xl text-center border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                    <ShieldCheck className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Diagnostics</h3>
                                <p className="text-text-muted">We use advanced technology to ensure precision and accuracy in all our diagnostic reports.</p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-2xl text-center border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                    <HeartPulse className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Patient-First Service</h3>
                                <p className="text-text-muted">We value your time and comfort, offering quick services and a supportive environment.</p>
                            </div>
                        </div>

                        <div className="mt-16 text-center">
                            <Link href="/contact" className="inline-flex items-center justify-center rounded-md bg-green-600 px-8 py-3 text-base font-medium text-white shadow hover:bg-green-700 transition-colors">
                                Contact Us Today
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
