import Link from "next/link";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-50 border-t pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white">
                                <span className="font-bold text-lg">+</span>
                            </div>
                            <span className="font-bold text-lg text-primary-dark">CARE &apos;N&apos; CURE</span>
                        </div>
                        <p className="text-sm text-text-muted max-w-xs">
                            Providing accurate diagnostics, caring medical consultation, and reliable healthcare services for the community in ECIL, Secunderabad.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-sm text-text-muted hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/about" className="text-sm text-text-muted hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="text-sm text-text-muted hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="/reviews" className="text-sm text-text-muted hover:text-primary transition-colors">Patient Reviews</Link></li>
                            <li><Link href="/contact" className="text-sm text-text-muted hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Our Services</h3>
                        <ul className="space-y-3">
                            <li className="text-sm text-text-muted">General Medical Consultation</li>
                            <li className="text-sm text-text-muted">Blood Tests</li>
                            <li className="text-sm text-text-muted">Diagnostic Reports</li>
                            <li className="text-sm text-text-muted">Health Checkups</li>
                            <li className="text-sm text-text-muted">Preventive Care</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm text-text-muted">
                                <MapPin className="h-5 w-5 text-primary shrink-0" />
                                <span>Plot-1-7-23, Road No. 3, Beside Ayyappa Swamy Temple Road, South Kamala Nagar, ECIL, Moula Ali, Secunderabad, Telangana 500062</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-text-muted">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <a href="tel:06303686770" className="hover:text-primary transition-colors">063036 86770</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-text-muted">
                                <Clock className="h-5 w-5 text-primary shrink-0" />
                                <span>Open 7 AM - 12 PM Everyday</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between">
                    <p className="text-xs text-gray-500 text-center md:text-left">
                        &copy; {new Date().getFullYear()} CARE &apos;N&apos; CURE CLINIC &amp; DIAGNOSTICS. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0">
                        <p className="text-xs text-gray-500">
                            Top Rated Diagnostic Center in ECIL
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
