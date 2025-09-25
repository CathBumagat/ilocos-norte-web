import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/landing/navigation-menu';
import { navigation } from '@/data/navigation-links';
import { Dialog, DialogPanel, Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Link } from '@inertiajs/react';
import { ChevronDownIcon, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Header({ isHomePage = false }: { isHomePage?: boolean }) {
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
            className={`fixed inset-x-0 top-0 z-10 transition-all duration-300 ${isHomePage ? (scrolled ? 'bg-[#033384] shadow-xs' : 'bg-transparent') : 'border-b-4 border-b-red-700 bg-[#033384] shadow-xs'}`}
        >
            <nav aria-label="Global" className="mx-auto w-full max-w-7xl px-4 py-2 lg:px-0">
                <div className="flex items-center justify-between">
                    <div className="flex lg:flex-1">
                        <a href="/" className="">
                            <span className="sr-only"></span>
                            <div className="flex space-x-2">
                                <img alt="" src="/images/logos/ilocosnorte.png" className="h-15 w-auto" />
                                <img alt="" src="/images/logos/bagong-pilipinas-light.png" className="h-15 w-auto" />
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
                        <NavigationMenu viewport={false}>
                            <NavigationMenuList>
                                {navigation.map((item) => (
                                    <NavigationMenuItem key={item.name}>
                                        {item.children ? (
                                            <>
                                                <NavigationMenuTrigger>{item.name}</NavigationMenuTrigger>
                                                <NavigationMenuContent>
                                                    <ul className="grid w-[200px] gap-1">
                                                        {item.children.map((child) => (
                                                            <li key={child.title}>
                                                                <NavigationMenuLink asChild>
                                                                    <Link
                                                                        href={child.href}
                                                                        className="block rounded-md text-sm font-medium text-gray-800 hover:bg-[#033384] hover:text-white dark:text-white dark:hover:bg-blue-500"
                                                                    >
                                                                        {child.title}
                                                                    </Link>
                                                                </NavigationMenuLink>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </NavigationMenuContent>
                                            </>
                                        ) : (
                                            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                                                <Link href={item.href}>{item.name}</Link>
                                            </NavigationMenuLink>
                                        )}
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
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
                                <img alt="" src="/images/logos/ilocosnorte.png" className="h-15 w-auto" />
                                <img alt="" src="/images/logos/bagong-pilipinas-dark.png" className="h-15 w-auto" />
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
                                {navigation.map((item) =>
                                    item.children ? (
                                        <Disclosure key={item.name} as="div" className="-mx-3">
                                            <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">
                                                {item.name}
                                                <ChevronDownIcon
                                                    aria-hidden="true"
                                                    className="size-5 flex-none transition-transform group-data-[open]:rotate-180"
                                                />
                                            </DisclosureButton>
                                            <DisclosurePanel className="mt-2 space-y-2">
                                                {item.children.map((child) => (
                                                    <DisclosureButton
                                                        key={child.title}
                                                        as="a"
                                                        href={child.href}
                                                        className="block rounded-lg py-2 pr-3 pl-6 text-sm font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5"
                                                    >
                                                        {child.title}
                                                    </DisclosureButton>
                                                ))}
                                            </DisclosurePanel>
                                        </Disclosure>
                                    ) : (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-gray-800 hover:bg-gray-200 dark:text-white dark:hover:bg-white/5"
                                        >
                                            {item.name}
                                        </a>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </DialogPanel>
            </Dialog>
        </header>
    );
}
