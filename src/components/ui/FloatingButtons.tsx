import { Phone } from "lucide-react";

export function FloatingButtons() {
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
            {/* Call Button */}
            <a
                href="tel:06303686770"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark hover:-translate-y-1 transition-all duration-300"
                aria-label="Call Clinic"
            >
                <Phone className="h-6 w-6" />
            </a>

            {/* WhatsApp Button */}
            <a
                href="https://wa.me/9106303686770"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1DA851] hover:-translate-y-1 transition-all duration-300"
                aria-label="WhatsApp Clinic"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    <path d="M11.996 0c-6.627 0-11.996 5.369-11.996 11.996 0 2.126.549 4.135 1.517 5.908l-1.517 5.564 5.719-1.498c1.727.904 3.674 1.418 5.753 1.418 6.628 0 11.996-5.369 11.996-11.996 0-6.627-5.368-11.996-11.996-11.996zm6.545 17.203c-.266.75-1.558 1.442-2.148 1.5-1.127.108-2.618-.4-5.269-1.498-3.187-1.319-5.253-4.595-5.413-4.809-.159-.215-1.295-1.726-1.295-3.292 0-1.567.824-2.341 1.118-2.653.294-.311.64-.389.853-.389.213 0 .426 0 .612.009.196.009.456-.076.696.505.24.582.825 2.016.899 2.164.074.149.122.325.016.538-.108.213-.159.348-.319.538-.159.189-.336.4-.482.551-.158.158-.328.332-.142.652.186.321.826 1.365 1.764 2.222 1.212 1.106 2.229 1.442 2.541 1.589.313.149.497.122.684-.085.186-.208.802-.931 1.015-1.251.213-.321.425-.266.718-.159.293.107 1.848.871 2.167 1.031.32.159.531.24.612.373.079.133.079.774-.187 1.524z" />
                </svg>
            </a>
        </div>
    );
}
