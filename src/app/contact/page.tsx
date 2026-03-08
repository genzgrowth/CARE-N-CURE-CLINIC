"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Send, Calendar, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Mock form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            // Reset after 5s
            setTimeout(() => setSubmitted(false), 5000);
            (e.target as HTMLFormElement).reset();
        }, 1500);
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary pt-16 pb-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact &amp; Appointment</h1>
                    <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                        Get in touch with us or request an appointment. We&apos;re here to help.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

                        {/* Left Column: Contact Info & Map */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-8">Clinic Information</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                            <Phone className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Call Us</p>
                                            <a href="tel:06303686770" className="text-xl font-bold text-gray-900 hover:text-primary transition-colors">
                                                063036 86770
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                            <Clock className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Operating Hours</p>
                                            <p className="text-lg font-bold text-gray-900">Open 7 AM - 12 PM Everyday</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                            <MapPin className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Our Location</p>
                                                <p className="text-lg font-medium text-gray-900">CARE &apos;N&apos; CURE CLINIC &amp; DIAGNOSTICS</p>
                                                <p className="text-gray-700">Plot-1-7-23, Road No. 3<br />Beside Ayyappa Swamy Temple Road<br />South Kamala Nagar, ECIL<br />Moula Ali, Secunderabad, Telangana 500062</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="h-[350px] w-full rounded-2xl overflow-hidden shadow-sm border border-gray-200">
                                <iframe
                                    src="https://maps.google.com/maps?q=CARE%20N%20CURE%20CLINIC%20%26%20DIAGNOSTICS,%20ECIL,%20Secunderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Google Map showing clinic location"
                                ></iframe>
                            </div>
                        </div>

                        {/* Right Column: Appointment Form */}
                        <div id="appointment" className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
                            <div className="flex items-center gap-3 mb-8">
                                <Calendar className="h-8 w-8 text-primary" />
                                <h2 className="text-3xl font-bold text-gray-900">Request Appointment</h2>
                            </div>

                            {submitted ? (
                                <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                                    <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                                    <p className="text-green-700">Thank you for reaching out. Our team will contact you shortly to confirm your appointment.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors resize-none"
                                            placeholder="Please briefly describe your symptoms or the test you need..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-4 text-base font-bold text-white shadow-md hover:bg-green-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? "Submitting..." : (
                                            <>
                                                Request Appointment
                                                <Send className="h-4 w-4" />
                                            </>
                                        )}
                                    </button>
                                    <p className="text-xs text-center text-gray-500 mt-4">
                                        * Our staff will call you to confirm the exact time of your appointment.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
