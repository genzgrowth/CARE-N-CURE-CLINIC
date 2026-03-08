import { Star, Quote } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Patient Reviews | CARE 'N' CURE CLINIC & DIAGNOSTICS",
    description: "Read verified patient reviews for CARE 'N' CURE CLINIC & DIAGNOSTICS in ECIL. See why patients trust our accurate reports and caring doctors.",
};

const reviews = [
    {
        id: 1,
        text: "Appreciate the quality of service that I've received from Care \"N\" Cure Clinic & Diagnostics. Their competence, caring nature, sincerity, valuing customer's time - all these together have shaped them as the most trusted diagnostic service.",
        author: "MOVIES ADDA",
        highlights: ["competence", "caring nature"]
    },
    {
        id: 2,
        text: "I would definitely recommend Care N Cure clinic to my friends and family with acne scars issue because of the overwhelming customer service, staff and results. One Digonstics that is totally reliable yo Visit the clinic and you'll definitely walk out with a smiling face.",
        author: "Mnaveen Reddy",
        highlights: ["acne scars issue", "customer service"]
    },
    {
        id: 3,
        text: "One of the best and quick services providers. Plus very responsive too. I definitely recommend this place for your diagnostic needs",
        author: "P K",
        highlights: ["quick services", "very responsive"]
    },
    {
        id: 4,
        text: "Reasonable prices with quality reports good collection boys and doctor",
        author: "Verified Patient",
        highlights: ["Reasonable prices", "quality reports"]
    },
    {
        id: 5,
        text: "Experienced doctors and staff was very supportive",
        author: "Verified Patient",
        highlights: ["Experienced doctors", "supportive"]
    },
    {
        id: 6,
        text: "Good service at low cost",
        author: "Verified Patient",
        highlights: ["Good service", "low cost"]
    }
];

export default function ReviewsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Page Header */}
            <section className="bg-primary pt-16 pb-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Patient Reviews</h1>

                    <div className="inline-flex flex-col items-center bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-4xl font-bold text-white">5.0</span>
                            <div className="flex text-yellow-400">
                                <Star className="h-6 w-6 fill-yellow-400" />
                                <Star className="h-6 w-6 fill-yellow-400" />
                                <Star className="h-6 w-6 fill-yellow-400" />
                                <Star className="h-6 w-6 fill-yellow-400" />
                                <Star className="h-6 w-6 fill-yellow-400" />
                            </div>
                        </div>
                        <p className="text-blue-100 font-medium">Based on 74 Google Reviews</p>
                    </div>
                </div>
            </section>

            {/* Reviews Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {reviews.map((review) => (
                            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
                                <Quote className="absolute top-6 right-6 h-10 w-10 text-gray-100" />
                                <div className="flex text-yellow-500 mb-6">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-yellow-500" />)}
                                </div>
                                <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed">
                                    &quot;{review.text}&quot;
                                </p>

                                <div className="mt-auto">
                                    <div className="h-px bg-gray-100 mb-4 w-full"></div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {review.highlights.map((highlight, i) => (
                                            <span key={i} className="text-xs font-semibold uppercase tracking-wider text-primary bg-blue-50 px-2.5 py-1 rounded-full">
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="font-semibold text-gray-900">— {review.author}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center space-y-6">
                        <h3 className="text-2xl font-bold text-gray-900">Experience our care for yourself</h3>
                        <Link href="/contact#appointment" className="inline-flex items-center justify-center rounded-md bg-green-600 px-8 py-3 text-base font-medium text-white shadow hover:bg-green-700 transition-colors">
                            Book an Appointment
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
