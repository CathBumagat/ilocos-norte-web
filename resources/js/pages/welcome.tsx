import { Dialog, DialogPanel } from '@headlessui/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navigation = [
    { name: 'Goverment', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Transparency', href: '#' },
    { name: 'News', href: '#' },
    { name: 'Contact', href: '#' },
];

const municipalities = [
    'Adams',
    'Bacarra',
    'Badoc',
    'Bangui',
    'Banna',
    'Batac',
    'Burgos',
    'Carasi',
    'Currimao',
    'Dingras',
    'Dumalneg',
    'Laoag City',
    'Marcos',
    'Nueva Era',
    'Pagudpud',
    'Paoay',
    'Pasuquin',
    'Piddig',
    'Pinili',
    'San Nicolas',
    'Sarrat',
    'Solsona',
    'Vintar',
];

const services = [
    {
        name: 'Scholarship',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Supporting Ilocano students through financial assistance for their education.',
    },
    {
        name: 'Job Opportunity',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Connecting Ilocanos to career opportunities and employment support.',
    },
    { name: 'Agri ka Dito', href: '#', imageSrc: 'https://picsum.photos/200/300', description: 'Strengthening agriculture to sustain communities.' },
    {
        name: 'Medical Services',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Ensuring quality medical programs and services for every Ilocano.',
    },
];
export default function Example() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20); // trigger blur after 20px
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <main>
                <header
                    id="header"
                    className={`fixed inset-x-0 top-0 z-10 transition-all duration-500 ${scrolled ? 'bg-white/10 backdrop-blur-xs' : 'bg-transparent'}`}
                >
                    <nav aria-label="Global" className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between p-2.5 lg:px-2.5">
                        <div className="flex lg:flex-1">
                            <a href="#" className="">
                                <span className="sr-only"></span>
                                <div className="flex space-x-2">
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-12 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-12 w-auto" />
                                </div>
                            </a>
                        </div>
                        <div className="flex lg:hidden">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(true)}
                                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
                            >
                                <span className="sr-only">Open main menu</span>

                                <Menu />
                            </button>
                        </div>
                        <div className="hidden lg:flex lg:gap-x-8">
                            {navigation.map((item) => (
                                <a key={item.name} href={item.href} className="text-sm/6 font-semibold text-white">
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </nav>
                    <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                        <div className="fixed inset-0 z-50" />
                        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
                            <div className="flex items-center justify-between">
                                <a href="#" className="-m-1.5 p-1.5">
                                    <span className="sr-only">Your Company</span>
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-12 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-12 w-auto" />
                                </a>
                                <button type="button" onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-md p-2.5 text-gray-200">
                                    <span className="sr-only">Close menu</span>
                                    <X />
                                </button>
                            </div>
                            <div className="mt-6 flow-root">
                                <div className="-my-6 divide-y divide-white/10">
                                    <div className="space-y-2 py-6">
                                        {navigation.map((item) => (
                                            <a
                                                key={item.name}
                                                href={item.href}
                                                className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5"
                                            >
                                                {item.name}
                                            </a>
                                        ))}
                                    </div>
                                    <div className="py-6">
                                        <a
                                            href="#"
                                            className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/5"
                                        >
                                            Log in
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </DialogPanel>
                    </Dialog>
                </header>

                <section
                    id="hero"
                    className="h-screen bg-[linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.2)),linear-gradient(to_top,rgba(0,92,255,0)_0%,rgba(0,92,255,0.5)_40%,rgba(1,72,194,0.75)_70%,rgba(3,51,132,1)_100%),url('/images/hero/capitol.webp')] bg-cover bg-center"
                >
                    <div className="relative">
                        <div className="mx-auto max-w-7xl py-48 sm:py-48 lg:py-48">
                            <div className="text-center">
                                <h1 className="font-bebas-neue text-3xl leading-none text-white md:text-4xl lg:text-5xl">
                                    PROVINCIAL GOVERNMENT OF <br />{' '}
                                    <span className="font-bebas-neue text-[62px] md:text-[76px] lg:text-[100px]">ILOCOS NORTE</span>
                                </h1>
                            </div>
                        </div>
                    </div>
                    <div className="absolute right-0 bottom-4 left-0 text-center">
                        <div className="px-2 font-bebas-neue text-white sm:px-4">
                            <div className="flex flex-wrap justify-center gap-x-2 md:gap-x-2 lg:gap-x-3">
                                {municipalities.map((municipality, index) => (
                                    <span key={index} className="text-lg sm:text-base md:text-lg lg:text-xl">
                                        {municipality}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white">
                    <div className="mx-auto w-full max-w-7xl px-5 py-10 lg:px-0 lg:py-15">
                        <h2 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">GOVERNMENT SERVICES</h2>
                        <p className="font-roboto text-sm text-[#62718D]">
                            Ilocos Norte offers accessible services that empower people and strengthen communities.
                        </p>
                        <div className="mt-10">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                {services.map((service, index) => (
                                    <a key={index} href={service.href} className="group relative h-80 w-full overflow-hidden rounded-2xl shadow-lg">
                                        {/* Background image */}
                                        <img
                                            src={service.imageSrc}
                                            alt={service.name}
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
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
