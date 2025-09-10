import { Dialog, DialogPanel, Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import clsx from 'clsx';
import { ChevronDownIcon, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navigation = [
    { name: 'Services', href: '#' },
    { name: 'Transparency', href: '#' },
    { name: 'News', href: '#' },
    { name: 'Contact', href: '#' },
];

export default function Header() {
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
        <header
            id="header"
            className={`fixed inset-x-0 top-0 z-10 transition-all duration-300 ${scrolled ? 'bg-[#033384] shadow-xs' : 'bg-transparent'}`}
        >
            <nav aria-label="Global" className="mx-auto w-full max-w-7xl px-4 py-2 lg:px-0">
                <div className="flex items-center justify-between">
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
                    <div className="hidden lg:flex lg:gap-x-5">
                        <Popover>
                            {({ open }) => (
                                <>
                                    <PopoverButton className="flex cursor-pointer items-center gap-x-1 text-sm/6 font-semibold text-white focus:outline-none data-active:text-white data-focus:outline data-focus:outline-white data-hover:text-blue-500">
                                        Government <ChevronDownIcon className={clsx('size-5 flex-none', open && 'rotate-180')} />
                                    </PopoverButton>
                                    <PopoverPanel
                                        transition
                                        anchor="bottom"
                                        className="divide-gray/5 z-10 min-w-60 divide-y rounded-xl bg-white text-sm/6 shadow-sm transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0"
                                    >
                                        <div className="p-3">
                                            <a
                                                className="block rounded-lg px-3 py-2 text-[#033384] transition hover:bg-[#033384] hover:text-white"
                                                href="#"
                                            >
                                                <p className="font-semibold">History</p>
                                            </a>
                                            <a
                                                className="block rounded-lg px-3 py-2 text-[#033384] transition hover:bg-[#033384] hover:text-white"
                                                href="#"
                                            >
                                                <p className="font-semibold">Department and Offices</p>
                                            </a>
                                            <a
                                                className="block rounded-lg px-3 py-2 text-[#033384] transition hover:bg-[#033384] hover:text-white"
                                                href="#"
                                            >
                                                <p className="font-semibold">Cities and Municipalities</p>
                                            </a>
                                        </div>
                                        <div className="h-20"></div>
                                    </PopoverPanel>
                                </>
                            )}
                        </Popover>
                        <Popover>
                            <PopoverButton className="flex cursor-pointer items-center gap-x-1 text-sm/6 font-semibold text-white focus:outline-none data-active:text-white data-focus:outline data-focus:outline-white data-hover:text-blue-500">
                                Services <ChevronDownIcon aria-hidden="true" className="size-5 flex-none" />
                            </PopoverButton>
                            <PopoverPanel
                                transition
                                anchor="bottom"
                                className="z-10 divide-y divide-white/5 rounded-xl bg-white/5 text-sm/6 transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0"
                            >
                                <div className="p-3">
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-white">Insights</p>
                                    </a>
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-white">Automations</p>
                                    </a>
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-white">Reports</p>
                                    </a>
                                </div>
                            </PopoverPanel>
                        </Popover>
                        <Popover>
                            <PopoverButton className="flex cursor-pointer items-center gap-x-1 text-sm/6 font-semibold text-white focus:outline-none data-active:text-white data-focus:outline data-focus:outline-white data-hover:text-blue-500">
                                Transparency <ChevronDownIcon aria-hidden="true" className="size-5 flex-none" />
                            </PopoverButton>
                            <PopoverPanel
                                transition
                                anchor="bottom"
                                className="z-10 w-auto divide-y divide-white/5 rounded-xl bg-white text-sm/6 transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0"
                            >
                                <div className="p-3">
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-[#033384] hover:text-blue-500">Bids and Awards</p>
                                    </a>
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-[#033384] hover:text-blue-500">Financial Reports</p>
                                    </a>
                                    <a className="block rounded-lg px-3 py-2 transition hover:bg-white/5" href="#">
                                        <p className="font-semibold text-[#033384] hover:text-blue-500">Downloads</p>
                                    </a>
                                </div>
                            </PopoverPanel>
                        </Popover>
                        <a href="#" className="text-sm/6 font-semibold text-white hover:text-blue-500">
                            News
                        </a>

                        <a href="#" className="text-sm/6 font-semibold text-white hover:text-blue-500">
                            Contact
                        </a>
                    </div>
                </div>
            </nav>
            <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                <div className="fixed inset-0 z-50" />
                <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-4 py-2 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
                    <div className="flex items-center justify-between">
                        <a href="#" className="-m-1.5 p-1.5">
                            <span className="sr-only">Ilocos Norte</span>
                            <div className="flex space-x-2">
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
    );
}
