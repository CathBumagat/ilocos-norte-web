import { Book, Gavel, Speech, SquareUserRound } from 'lucide-react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import Card from '@/components/landing/card';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

import ButtonCard from '@/components/landing/button-card';
import Header from '@/components/landing/header';

import Button from '@/components/landing/button';
import { CardNews } from '@/components/landing/card-news';
import CopyRight from '@/components/landing/copyright';
import Footer from '@/components/landing/footer';
import { TransparencyLink } from '@/components/landing/transparency-link';
import { municipalities } from '@/data/municipalities';
import { services } from '@/data/services';
import { bids, financial } from '@/data/transparency';
import { bac, executiveOrder, financialReport, governor, missionVision } from '@/routes/landing';
import { News } from '@/types/news';

export default function HomePage({ articles }: { articles: News[] }) {
    return (
        <>
            <Header isHomePage />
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
                                        {municipality.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white py-10 md:py-15" id="services">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <h2 className="font-roboto-slab text-3xl font-bold text-primary-blue sm:text-4xl md:text-5xl">GOVERNMENT SERVICES</h2>
                        <p className="font-roboto text-sm text-gray-500">
                            Ilocos Norte offers accessible services that empower people and strengthen communities.
                        </p>
                    </div>
                    <div className="mx-auto w-full max-w-7xl">
                        <Swiper
                            spaceBetween={20}
                            slidesPerView={4}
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
                                    slidesPerView: 5,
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
                        pagination={true}
                        modules={[Pagination]}
                        className="mySwiper h-[500px] lg:h-[400px]" // fixed height for the whole swiper
                    >
                        <SwiperSlide className="h-full">
                            <div className="h-full bg-[linear-gradient(rgba(3,51,132,0.9),rgba(3,51,132,0.9)),url('/images/carousel/image-1.jpg')] bg-cover bg-center">
                                <div className="mx-auto h-full max-w-7xl">
                                    <div className="grid h-full items-center justify-center gap-0 p-6 sm:p-10 md:grid-cols-2 lg:gap-8 lg:p-0">
                                        <div className="order-1 flex justify-center md:order-2">
                                            <img
                                                src="/images/logos/ilocosnorte.png"
                                                alt="Ilocos Norte Logo"
                                                className="h-25 object-contain sm:h-32 md:h-48 lg:h-65"
                                            />
                                        </div>

                                        <div className="order-2 text-center md:order-1 md:text-left">
                                            <h2 className="mb-4 font-roboto-slab text-3xl font-bold text-white sm:text-4xl md:text-5xl">Mission</h2>
                                            <p className="mb-8 font-roboto text-xs leading-relaxed text-white sm:text-sm md:text-base lg:text-lg">
                                                Our mission is to empower communities by fostering sustainable growth, innovation, and inclusivity,
                                                ensuring opportunities for everyone to thrive.
                                            </p>

                                            <h2 className="mb-4 font-roboto-slab text-3xl font-bold text-white sm:text-4xl md:text-5xl">Vision</h2>
                                            <p className="font-roboto text-xs leading-relaxed text-white sm:text-sm md:text-base lg:text-lg">
                                                Our vision is to build a future where progress and collaboration create lasting impact, transforming
                                                lives and shaping a better tomorrow.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide className="h-full">
                            <div className="h-full bg-[linear-gradient(rgba(3,51,132,0.9),rgba(3,51,132,0.9)),url('/images/carousel/image-2.jpg')] bg-cover bg-center">
                                <div className="mx-auto h-full max-w-7xl">
                                    <div className="grid h-full p-6 sm:p-10">
                                        <div className="text-center">
                                            <h2 className="mb-5 font-roboto-slab text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                                Announcement
                                            </h2>
                                        </div>

                                        <p className="mb-10 text-justify font-roboto text-xs leading-relaxed text-white sm:text-sm md:text-base lg:text-lg">
                                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut sapiente hic veritatis ad quod pariatur
                                            tenetur itaque aspernatur voluptatem. Necessitatibus deserunt at molestias commodi nostrum fugit cum, sed
                                            quae dolorum. Aliquid temporibus officia qui, iste nulla ratione saepe illum cumque inventore nobis
                                            repudiandae ad dolore minus atque numquam, amet, explicabo error. Magni itaque id voluptas excepturi
                                            quisquam explicabo eum nam. saepe repellat.
                                        </p>

                                        <div className="flex justify-center">
                                            <img
                                                src="/images/carousel/capitol.png"
                                                alt="Capitol Logo"
                                                className="h-16 object-contain sm:h-20 md:h-28 lg:h-32"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </section>
                <section id="governor" className="bg-white pt-10 pb-10 md:pt-15 md:pb-0">
                    <div className="mx-auto w-full max-w-7xl px-5 lg:px-0">
                        <div className="flex flex-col md:flex-row">
                            <div className="order-2 flex flex-col md:order-1">
                                <h2 className="mb-5 hidden font-roboto-slab text-3xl font-bold text-primary-blue sm:text-4xl md:block md:text-5xl">
                                    PROVINCIAL GOVERNMENT
                                </h2>
                                <div className="space-y-2 md:space-y-3">
                                    <ButtonCard title="GOVERNOR" link={governor().url}>
                                        <SquareUserRound />
                                    </ButtonCard>
                                    <ButtonCard title="EXECUTIVE ORDERS" link={executiveOrder().url}>
                                        <Gavel />
                                    </ButtonCard>
                                    <ButtonCard title="MISSION AND VISION" link={missionVision().url}>
                                        <Book />
                                    </ButtonCard>
                                </div>

                                <div className="mt-auto mb-10 hidden md:block">
                                    <h3 className="font-roboto-slab text-4xl font-bold text-primary-blue sm:text-3xl md:text-4xl">
                                        Hon. Cecilia Araneta Marcos
                                    </h3>
                                    <p className="font-roboto-slab text-xs leading-relaxed text-gray-700 sm:text-sm md:text-base lg:text-xl">
                                        Provincial Governor
                                    </p>
                                </div>
                            </div>

                            <div className="order-1 flex flex-col items-center md:order-2">
                                <h2 className="mb-5 self-start font-roboto-slab text-3xl font-bold text-primary-blue sm:text-4xl md:hidden md:text-5xl">
                                    PROVINCIAL GOVERNMENT
                                </h2>
                                {/* Images container */}
                                <div className="relative flex items-center justify-center">
                                    <img
                                        src="/images/logos/ilocosnorte.png"
                                        alt="Ilocos Norte"
                                        className="absolute inset-0 m-auto size-80 object-contain opacity-5 md:size-150"
                                    />

                                    <img
                                        src="/images/officials/governor/cecilia-araneta-marcos.png"
                                        alt="Cecilia Araneta Marcos"
                                        className="relative z-5 size-80 object-cover md:size-150"
                                    />
                                </div>

                                <div className="mt-6 mb-10 text-center md:hidden">
                                    <h3 className="font-roboto-slab text-2xl font-bold text-primary-blue sm:text-3xl md:text-4xl">
                                        Hon. Cecilia Araneta Marcos
                                    </h3>
                                    <p className="font-roboto-slab text-base leading-relaxed text-gray-700 sm:text-sm md:text-base lg:text-xl">
                                        Provincial Governor
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <section
                    id="about"
                    className="bg-[linear-gradient(rgba(255,255,255,0.9),rgba(255,255,255,0.9)),url('/images/misc/abele.jpg')] bg-cover bg-center bg-no-repeat"
                >
                    <div className="mx-auto w-full max-w-7xl px-5 py-5 lg:px-0">
                        <div className="flex flex-col gap-2 md:flex-row">
                            <Button title="SP MEMBERS" link="/sp-members" />
                            <Button title="RESOLUTIONS" link="/resolutions" />
                            <Button title="ORDINANCES" link="/ordinances" />
                            <Button title="DEPARTMENTS AND OFFICES" link="/departments" />
                            <Button title="CITIES AND MUNICIPALITIES" link="/cities-municipalities" />
                        </div>
                    </div>
                </section> */}
                <section id="transparency" className="bg-[#F0F0F0] pt-10 pb-10 md:pt-15 md:pb-0">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <div className="mb-10 flex items-center gap-x-2">
                            <div className="flex-shrink-0">
                                <img src="/images/logos/transparency-seal.png" alt="Transparency Seal" className="h-auto w-15 max-w-full md:w-18" />
                            </div>
                            <div>
                                <h2 className="font-roboto-slab text-3xl font-bold text-primary-blue sm:text-4xl md:text-5xl">TRANSPARENCY</h2>
                                <p className="font-roboto text-sm text-gray-500">Quick access to important government reports and resources.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
                            <div className="flex flex-col bg-white p-7">
                                <h2 className="mb-5 font-roboto-slab text-2xl font-bold text-primary-blue">BIDS AND AWARDS</h2>
                                <div className="flex-1 space-y-4">
                                    {bids.map((item, index) => (
                                        <TransparencyLink key={index} transparency={item} type="bid" />
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <a href={bac().url} className="font-roboto-slab text-base font-bold text-primary-blue underline">
                                        More Bids and Awards
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col bg-white p-7">
                                <h2 className="mb-5 font-roboto-slab text-2xl font-bold text-primary-blue">FINANCIAL REPORTS</h2>
                                <div className="flex-1 space-y-4">
                                    {financial.map((item, index) => (
                                        <TransparencyLink key={index} transparency={item} type="financial" />
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <a href={financialReport().url} className="font-roboto-slab text-base font-bold text-primary-blue underline">
                                        More Reports
                                    </a>
                                </div>
                            </div>
                        </div>
                    
                    </div>
                </section>
                <section id="about" className="bg-[#033384] py-10 md:py-3.5">
                    <div className="mx-auto w-full max-w-7xl px-5 lg:px-0">
                        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                            <div className="">
                                <h2 className="font-roboto-slab text-2xl font-bold text-white sm:text-2xl md:text-4xl">EXTERNAL LINKS</h2>
                                <p className="font-roboto text-sm text-gray-300">
                                    Access our other official websites and affiliated portals for more services, updates, and information.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 items-center justify-center gap-2">
                                <div className="group relative">
                                    <a href="https://ilocosnorte.ph" target="_blank">
                                        <img
                                            src="/images/banner-logo/im-in-ilocosnorte.webp"
                                            alt="ILOCOS NORTE IM IN"
                                            className="h-22 w-full rounded-md transition group-hover:brightness-50"
                                        />
                                        <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-white opacity-0 transition group-hover:opacity-100">
                                            Experience Ilocos
                                        </span>
                                    </a>
                                </div>

                                <div className="group relative">
                                    <a href="https://workinilocosnorte.ph" target="_blank">
                                        <img
                                            src="/images/banner-logo/workin-ilocosnorte.webp"
                                            alt="ILOCOS NORTE WORK IN"
                                            className="hover: h-22 w-full rounded-md transition group-hover:brightness-50"
                                        />
                                        <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-white opacity-0 transition group-hover:opacity-100">
                                            Apply Today
                                        </span>
                                    </a>
                                </div>

                                <div className="group relative">
                                    <a href="https://invest.ilocosnorte.gov.ph" target="_blank">
                                        <img
                                            src="/images/banner-logo/invest-ilocosnorte.webp"
                                            alt="ILOCOS NORTE INVEST"
                                            className="hover: h-22 w-full rounded-md transition group-hover:brightness-50"
                                        />
                                        <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-white opacity-0 transition group-hover:opacity-100">
                                            Invest Now
                                        </span>
                                    </a>
                                </div>
                                <div className="group relative">
                                    <a href="https://sumbong-in.ilocosnorte.ph" target="_blank">
                                        <img
                                            src="https://picsum.photos/seed/picsum/200/300"
                                            alt="ILOCOS NORTE INVEST"
                                            className="hover: h-22 w-full rounded-md transition group-hover:brightness-50"
                                        />
                                        <span className="absolute inset-0 flex items-center justify-center text-base font-bold text-white opacity-0 transition group-hover:opacity-100">
                                            Report Concern
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="news" className="bg-[#F0F0F0] pt-10 pb-10 md:pt-15 md:pb-0">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <div className="mb-10">
                            <h2 className="font-roboto-slab text-3xl font-bold text-primary-blue sm:text-4xl md:text-5xl">NEWS ON THE GO</h2>
                            <p className="font-roboto text-sm text-gray-500">
                                Get the latest updates and headlines from Ilocos Norte, anytime and anywhere.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-5">
                            {articles.map((item, index) => (
                                <CardNews articles={item} key={index} />
                            ))}
                        </div>

                        <div className="py-15 text-center">
                            <Button title="VIEW MORE" link="/news" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <CopyRight />
        </>
    );
}
