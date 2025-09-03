import { Gavel, Speech, SquareUserRound } from 'lucide-react';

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
import { TransparencyLink } from '@/components/landing/transparency-link';
import { municipalities } from '@/data/municipalities';
import { news } from '@/data/news';
import { services } from '@/data/services';
import { bids, financial } from '@/data/transparency';
import { Link } from '@inertiajs/react';

export default function HomePage() {
    return (
        <>
            <Header />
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
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <h2 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">GOVERNMENT SERVICES</h2>
                        <p className="font-roboto text-sm text-gray-500">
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
                                <h2 className="mb-5 font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">
                                    PROVINCIAL GOVERNMENT
                                </h2>
                                <div className="space-y-4">
                                    <ButtonCard title="GOVERNOR" link="/governor">
                                        <SquareUserRound />
                                    </ButtonCard>
                                    <ButtonCard title="EXECUTIVE ORDERS" link="/governor">
                                        <Gavel />
                                    </ButtonCard>
                                    <ButtonCard title="SPEECHES" link="/speech">
                                        <Speech />
                                    </ButtonCard>
                                </div>

                                <div className="mt-auto mb-10 hidden md:block">
                                    <h3 className="font-roboto-slab text-4xl font-bold text-[#033384] sm:text-3xl md:text-4xl">
                                        Hon. Cecilia Araneta Marcos
                                    </h3>
                                    <p className="font-roboto-slab text-xs leading-relaxed text-gray-700 sm:text-sm md:text-base lg:text-xl">
                                        Provincial Governor
                                    </p>
                                </div>
                            </div>

                            <div className="order-1 flex flex-col items-center md:order-2">
                                {/* Images container */}
                                <div className="relative flex items-center justify-center">
                                    <img
                                        src="/images/logos/ilocosnorte.png"
                                        alt="Ilocos Norte"
                                        className="absolute inset-0 m-auto size-80 object-contain opacity-5 md:size-150"
                                    />

                                    <img
                                        src="/images/governor/cecilia-araneta-marcos.png"
                                        alt="Cecilia Araneta Marcos"
                                        className="relative z-5 size-80 object-cover md:size-150"
                                    />
                                </div>

                                <div className="mt-6 mb-10 text-center md:hidden">
                                    <h3 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-3xl md:text-4xl">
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
                <section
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
                </section>
                <section id="transparency" className="bg-[#F0F0F0] pt-10 pb-10 md:pt-15 md:pb-0">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <div className="mb-10 flex items-center gap-x-2">
                            <div className="flex-shrink-0">
                                <img src="/images/logos/transparency-seal.png" alt="Transparency Seal" className="h-auto w-15 max-w-full md:w-18" />
                            </div>
                            <div>
                                <h2 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">TRANSPARENCY</h2>
                                <p className="font-roboto text-sm text-gray-500">Quick access to important government reports and resources.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
                            <div className="flex flex-col bg-white p-7">
                                <h2 className="mb-5 font-roboto-slab text-2xl font-bold text-[#033384]">BIDS AND AWARDS</h2>
                                <div className="flex-1 space-y-4">
                                    {bids.map((item, index) => (
                                        <TransparencyLink key={index} transparency={item} type="bid" />
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <a href="#" className="font-roboto-slab text-base font-bold text-[#033384] underline">
                                        More Bids and Awards
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col bg-white p-7">
                                <h2 className="mb-5 font-roboto-slab text-2xl font-bold text-[#033384]">FINANCIAL REPORTS</h2>
                                <div className="flex-1 space-y-4">
                                    {financial.map((item, index) => (
                                        <TransparencyLink key={index} transparency={item} type="financial" />
                                    ))}
                                </div>
                                <div className="mt-8 text-center">
                                    <a href="#" className="font-roboto-slab text-base font-bold text-[#033384] underline">
                                        More Reports
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="py-15 text-center">
                            <Button title="EXPLORE ALL" link="#" />
                        </div>
                    </div>
                </section>
                <section id="about" className="bg-[#033384] py-10 md:py-15">
                    <div className="mx-auto w-full max-w-7xl px-5 lg:px-0">
                        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                            <div className="">
                                <h2 className="font-roboto-slab text-2xl font-bold text-white sm:text-2xl md:text-4xl">EXTERNAL LINKS</h2>
                                <p className="font-roboto text-sm text-gray-300">
                                    Access our other official websites and affiliated portals for more services, updates, and information.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-4">
                                <a href="https://ilocosnorte.ph" target="_blank">
                                    <img src="/images/logos/ilocos-norte-im-in.png" alt="ILOCOS NORTE IM IN" className="h-16 w-auto" />
                                </a>
                                <a href="https://workinilocosnorte.ph" target="_blank">
                                    <img src="/images/logos/ilocos-norte-work-in.webp" alt="ILOCOS NORTE WORK IN" className="h-14 w-auto" />
                                </a>
                                <a href="https://invest.ilocosnorte.gov.ph" target="_blank">
                                    <img src="/images/logos/ilocos-norte-invest.webp" alt="ILOCOS NORTE INVEST" className="h-14 w-auto" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="news" className="bg-[#F0F0F0] pt-10 pb-10 md:pt-15 md:pb-0">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                        <div className="mb-10">
                            <h2 className="font-roboto-slab text-3xl font-bold text-[#033384] sm:text-4xl md:text-5xl">NEWS ON THE GO</h2>
                            <p className="font-roboto text-sm text-gray-500">
                                Get the latest updates and headlines from Ilocos Norte, anytime and anywhere.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-5">
                            {news.map((item, index) => (
                                <CardNews news={item} key={index} />
                            ))}
                        </div>
                        <div className="py-15 text-center">
                            <Button title="VIEW MORE" link="#" />
                        </div>
                    </div>
                </section>
            </main>
            <footer className="bg-white py-10 md:py-15">
                <div className="mx-auto w-full max-w-7xl px-5 pb-5 lg:px-0 lg:pb-10">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <div>
                            <h3 className="font-roboto text-2xl font-bold text-[#033384]">CONNECT</h3>
                            <p className="font-roboto text-sm text-gray-500">Follow us on social media</p>
                            <div className="mb-3 flex flex-row items-center gap-3">
                                <a href="#">
                                    <svg className='fill-[#033384]' xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 32 32">
                                        <path d="M16,2c-7.732,0-14,6.268-14,14,0,6.566,4.52,12.075,10.618,13.588v-9.31h-2.887v-4.278h2.887v-1.843c0-4.765,2.156-6.974,6.835-6.974,.887,0,2.417,.174,3.043,.348v3.878c-.33-.035-.904-.052-1.617-.052-2.296,0-3.183,.87-3.183,3.13v1.513h4.573l-.786,4.278h-3.787v9.619c6.932-.837,12.304-6.74,12.304-13.897,0-7.732-6.268-14-14-14Z"></path>
                                    </svg>
                                </a>
                                <a href="#">
                                    <svg className='fill-[#033384]' xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
                                        <path d="M10.202,2.098c-1.49,.07-2.507,.308-3.396,.657-.92,.359-1.7,.84-2.477,1.619-.776,.779-1.254,1.56-1.61,2.481-.345,.891-.578,1.909-.644,3.4-.066,1.49-.08,1.97-.073,5.771s.024,4.278,.096,5.772c.071,1.489,.308,2.506,.657,3.396,.359,.92,.84,1.7,1.619,2.477,.779,.776,1.559,1.253,2.483,1.61,.89,.344,1.909,.579,3.399,.644,1.49,.065,1.97,.08,5.771,.073,3.801-.007,4.279-.024,5.773-.095s2.505-.309,3.395-.657c.92-.36,1.701-.84,2.477-1.62s1.254-1.561,1.609-2.483c.345-.89,.579-1.909,.644-3.398,.065-1.494,.081-1.971,.073-5.773s-.024-4.278-.095-5.771-.308-2.507-.657-3.397c-.36-.92-.84-1.7-1.619-2.477s-1.561-1.254-2.483-1.609c-.891-.345-1.909-.58-3.399-.644s-1.97-.081-5.772-.074-4.278,.024-5.771,.096m.164,25.309c-1.365-.059-2.106-.286-2.6-.476-.654-.252-1.12-.557-1.612-1.044s-.795-.955-1.05-1.608c-.192-.494-.423-1.234-.487-2.599-.069-1.475-.084-1.918-.092-5.656s.006-4.18,.071-5.656c.058-1.364,.286-2.106,.476-2.6,.252-.655,.556-1.12,1.044-1.612s.955-.795,1.608-1.05c.493-.193,1.234-.422,2.598-.487,1.476-.07,1.919-.084,5.656-.092,3.737-.008,4.181,.006,5.658,.071,1.364,.059,2.106,.285,2.599,.476,.654,.252,1.12,.555,1.612,1.044s.795,.954,1.051,1.609c.193,.492,.422,1.232,.486,2.597,.07,1.476,.086,1.919,.093,5.656,.007,3.737-.006,4.181-.071,5.656-.06,1.365-.286,2.106-.476,2.601-.252,.654-.556,1.12-1.045,1.612s-.955,.795-1.608,1.05c-.493,.192-1.234,.422-2.597,.487-1.476,.069-1.919,.084-5.657,.092s-4.18-.007-5.656-.071M21.779,8.517c.002,.928,.755,1.679,1.683,1.677s1.679-.755,1.677-1.683c-.002-.928-.755-1.679-1.683-1.677,0,0,0,0,0,0-.928,.002-1.678,.755-1.677,1.683m-12.967,7.496c.008,3.97,3.232,7.182,7.202,7.174s7.183-3.232,7.176-7.202c-.008-3.97-3.233-7.183-7.203-7.175s-7.182,3.233-7.174,7.203m2.522-.005c-.005-2.577,2.08-4.671,4.658-4.676,2.577-.005,4.671,2.08,4.676,4.658,.005,2.577-2.08,4.671-4.658,4.676-2.577,.005-4.671-2.079-4.676-4.656h0"></path>
                                    </svg>
                                </a>
                                <a href="#">
                                    <svg className='fill-[#033384]' xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 32 32">
                                        <path d="M31.331,8.248c-.368-1.386-1.452-2.477-2.829-2.848-2.496-.673-12.502-.673-12.502-.673,0,0-10.007,0-12.502,.673-1.377,.37-2.461,1.462-2.829,2.848-.669,2.512-.669,7.752-.669,7.752,0,0,0,5.241,.669,7.752,.368,1.386,1.452,2.477,2.829,2.847,2.496,.673,12.502,.673,12.502,.673,0,0,10.007,0,12.502-.673,1.377-.37,2.461-1.462,2.829-2.847,.669-2.512,.669-7.752,.669-7.752,0,0,0-5.24-.669-7.752ZM12.727,20.758V11.242l8.364,4.758-8.364,4.758Z"></path>
                                    </svg>
                                </a>
                            </div>
                            <p className="mb-3 font-roboto text-sm/4 text-gray-500">
                                Ilocos Norte Provincial Capitol Rizal St., Laoag City, Philippines 2900
                            </p>
                            <p className="font-roboto text-sm/4 text-gray-500">+63 (77) 772-1212 loc 131 (077) 772 1211</p>
                        </div>
                        <div>
                            <h3 className="mb-3 font-roboto text-2xl font-bold text-[#033384]">QUICK LINKS</h3>
                            <div className="space-y-2.5">
                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    About the Governor
                                </Link>
                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    Cities and Municipalities
                                </Link>
                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    Scholarships
                                </Link>

                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    Job Opportunity
                                </Link>

                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    Downloadable Forms
                                </Link>

                                <Link href="#" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                    News
                                </Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-3 font-roboto text-2xl font-bold text-[#033384]">EMERGENCY HOTLINES</h3>
                            <div className="space-y-2.5">
                                <div>
                                    <p className="font-roboto text-sm text-gray-500">Provincial Incidence Response Management</p>
                                    <a href="tel:+911" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                        911
                                    </a>
                                    <a href="tel:+0918 957 6979" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                        0918 957 6979
                                    </a>
                                </div>
                                <div>
                                    <p className="font-roboto text-sm text-gray-500">Provincial Resiliency Office</p>
                                    <a
                                        href="mailto:resiliency.office_ilocosnorte@yahoo.com"
                                        className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                    >
                                        resiliency.office_ilocosnorte@yahoo.com
                                    </a>
                                    <a href="tel:+0963 859 9555" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                        0963 859 9555
                                    </a>
                                </div>
                                <div>
                                    <p className="font-roboto text-sm text-gray-500">Ilocos Norte Police Provincial Office</p>

                                    <a href="tel:+0917 651 8047" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                        0917 651 8047
                                    </a>
                                    <a href="tel:+0998 598 5019" className="block font-roboto text-sm text-gray-500 hover:text-gray-700">
                                        0998 598 5019
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-2 font-roboto text-2xl font-bold text-[#033384]">GOVERNMENT LINKS</h3>
                            <div className="space-y-2.5">
                                <a
                                    href="https://www.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Official Government Portal
                                </a>
                                <a
                                    href="https://psa.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Philippine Statistics Authority
                                </a>
                                <a
                                    href="https://dfa.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Department of Foreign Affairs
                                </a>
                                <a
                                    href="https://doh.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Department of Health
                                </a>
                                <a
                                    href="https://sc.judiciary.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Supreme Court of the Philippines
                                </a>
                                <a
                                    href="https://www.deped.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Department of Education
                                </a>
                                <a
                                    href="https://pnp.gov.ph"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-roboto text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Philippine National Police
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
