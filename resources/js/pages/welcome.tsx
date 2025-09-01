import { Dialog, DialogPanel } from '@headlessui/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import Card from '@/components/landing/card';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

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
    {
        name: 'Economic Development',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Promoting economic growth and development for Ilocano communities.',
    },
    {
        name: 'Culture and Arts',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Preserving and promoting Ilocano culture and arts for generations to come.',
    },
    {
        name: 'Social Services',
        href: '#',
        imageSrc: 'https://picsum.photos/200/300',
        description: 'Providing essential social services and support for Ilocano communities.',
    },
];
export default function HomePage() {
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
            <header id="header" className={`fixed inset-x-0 top-0 z-10 transition-all duration-300 ${scrolled ? 'bg-[#033384]' : 'bg-transparent'}`}>
                <nav aria-label="Global" className="mx-auto w-full max-w-7xl p-2.5 lg:px-2.5">
                    <div className="flex items-center justify-between">
                        <div className="flex lg:flex-1">
                            <a href="#" className="">
                                <span className="sr-only"></span>
                                <div className="flex space-x-2">
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-11 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-11 w-auto" />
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
                    </div>
                </nav>
                <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                    <div className="fixed inset-0 z-50" />
                    <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
                        <div className="flex items-center justify-between">
                            <a href="#" className="-m-1.5 p-1.5">
                                <span className="sr-only">Ilocos Norte</span>
                                <div className="align-items-center flex gap-3">
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-12 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-12 w-auto" />
                                </div>
                            </a>
                            <button type="button" onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-md p-2.5 text-gray-900">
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
                                            className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-800 hover:bg-gray-200"
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </DialogPanel>
                </Dialog>
            </header>
            <main>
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

                <section className="bg-white py-10 md:py-15" id="services">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:pb-10">
                        <h2 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">GOVERNMENT SERVICES</h2>
                        <p className="font-roboto text-sm text-[#62718D]">
                            Ilocos Norte offers accessible services that empower people and strengthen communities.
                        </p>
                    </div>
                    <div className="lg:-ml-30">
                        <Swiper
                            spaceBetween={20}
                            slidesPerView={4.5}
                            loop={true}
                            breakpoints={{
                                320: {
                                    slidesPerView: 1.2,
                                    spaceBetween: 10,
                                    centeredSlides: true,
                                },
                                // when window width is >= 480px
                                480: {
                                    slidesPerView: 2.2,
                                    spaceBetween: 15,
                                    centeredSlides: true,
                                },

                                768: {
                                    slidesPerView: 3.2,
                                    spaceBetween: 15,
                                },
                                1024: {
                                    slidesPerView: 5.5,
                                    spaceBetween: 15,
                                },
                            }}
                        >
                            {services.map((service, index) => (
                                <SwiperSlide key={index}>
                                    <Card service={service} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
                <section id="vision-mission" className="">
                    <Swiper
                        navigation={true}
                        modules={[Navigation]}
                        className="mySwiper h-auto" // fixed height for the whole swiper
                    >
                        <SwiperSlide className="h-full">
                            <div className="h-full bg-[linear-gradient(rgba(36,68,120,0.9),rgba(36,68,120,0.9)),url('/images/carousel/image-1.jpg')] bg-cover bg-center">
                                <div className="mx-auto h-full max-w-7xl">
                                    <div className="grid h-full items-center justify-center gap-6 p-10 md:grid-cols-2">
                                        <div className="order-1 flex justify-center md:order-2 md:justify-end">
                                            <img src="/images/logos/ilocosnorte.png" alt="Ilocos Norte Logo" className="h-25 md:h-60 lg:h-90" />
                                        </div>

                                        <div className="order-2 text-center md:order-1 md:text-left">
                                            <h2 className="mb-4 font-roboto-slab text-5xl font-bold">Mission</h2>
                                            <p className="mb-10 font-roboto">
                                                Our mission is to empower communities by fostering sustainable growth, innovation, and inclusivity,
                                                ensuring opportunities for everyone to thrive.
                                            </p>
                                            <h2 className="mb-4 font-roboto-slab text-5xl font-bold">Vision</h2>
                                            <p className="mb-10 font-roboto">
                                                Our vision is to build a future where progress and collaboration create lasting impact, transforming
                                                lives and shaping a better tomorrow.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide className="h-full">
                            <div className="h-full bg-[linear-gradient(rgba(36,68,120,0.9),rgba(36,68,120,0.9)),url('/images/carousel/image-1.jpg')] bg-cover bg-center">
                                <div className="mx-auto h-full max-w-7xl">
                                    <div className="grid h-full items-center justify-center gap-6 p-10 md:grid-cols-2">
                                        <div className="order-1 flex justify-center md:order-2 md:justify-end">
                                            <img src="/images/logos/ilocosnorte.png" alt="Ilocos Norte Logo" className="h-25 md:h-60 lg:h-90" />
                                        </div>

                                        <div className="order-2 text-center md:order-1 md:text-left">
                                            <h2 className="mb-4 font-roboto-slab text-5xl font-bold">Mission</h2>
                                            <p className="mb-10 font-roboto">
                                                Our mission is to empower communities by fostering sustainable growth, innovation, and inclusivity,
                                                ensuring opportunities for everyone to thrive.
                                            </p>
                                            <h2 className="mb-4 font-roboto-slab text-5xl font-bold">Vision</h2>
                                            <p className="mb-10 font-roboto">
                                                Our vision is to build a future where progress and collaboration create lasting impact, transforming
                                                lives and shaping a better tomorrow.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </section>
                <section id="governor">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias numquam ea pariatur rem, architecto doloribus ipsum ducimus tempore voluptatem laboriosam quis id quibusdam quod inventore! Earum molestias cupiditate recusandae suscipit.
                </section>
            </main>
        </>
    );
}
