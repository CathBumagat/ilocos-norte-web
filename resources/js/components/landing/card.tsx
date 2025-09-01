// src/components/Card.tsx
export type Service = {
    href: string;
    imageSrc: string;
    name: string;
    description: string;
};

export default function Card({ service }: { service: Service }) {
    return (
        <div className="group relative h-90 w-full overflow-hidden rounded-2xl">
            <a href={service.href}>
                {/* Background image */}
                <img
                    src={service.imageSrc}
                    alt={service.name} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A5196]/100 via-[#0A162B]/30 to-transparent transition-opacity duration-500 group-hover:from-[#033384]/100 group-hover:via-[#0A162B]/30 group-hover:to-transparent" />

                {/* Text content */}
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="font-bebas-neue text-xl font-bold tracking-wider text-white">{service.name}</h3>
                    <p className="font-roboto text-xs/3 tracking-wide text-gray-200">{service.description}</p>
                </div>
            </a>
        </div>
    );
}
