import { Dialog, DialogPanel } from '@headlessui/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navigation = [
    { name: 'Goverment', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Transparency', href: '#' },
    { name: 'News', href: '#' },
    { name: 'Contact', href: '#' },
];
export default function Example() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // trigger blur after 20px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    return (
        <div className="bg-[linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.2)),linear-gradient(to_top,rgba(0,92,255,0)_0%,rgba(0,92,255,0.5)_40%,rgba(1,72,194,0.75)_70%,rgba(3,51,132,1)_100%),url('/images/hero/capitol.webp')] bg-cover bg-center h-screen">
            <div  className={`fixed inset-x-0 top-0 z-10 transition-all duration-300 ${
          scrolled ? "backdrop-blur" : "bg-transparent"
        }`}>
                <header className="h-16 md:h-20  max-w-7xl mx-auto">
                    <nav aria-label="Global" className="flex items-center justify-between p-3 lg:px-3">
                        <div className="flex lg:flex-1">
                            <a href="#" className="-m-1.5 p-1.5">
                                <span className="sr-only"></span>
                                <div className="flex space-x-2">
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-14 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-14 w-auto" />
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
                                    <img alt="" src="/images/logos/ilocosnorte.png" className="h-14 w-auto" />
                                    <img alt="" src="/images/logos/bagong-pilipinas.webp" className="h-14 w-auto" />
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
            </div>
            <div className="relative">
                <div className="mx-auto max-w-7xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="font-bebas-neue text-[48px] text-white ">
                            PROVINCIAL GOVERNMENT OF <br/> <span className='font-bebas-neue text-[96px]'>ILOCOS NORTE</span>
                        </h1>
                    </div>
                </div>
            </div>
        </div>
    );
}
