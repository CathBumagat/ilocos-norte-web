import Heading from '@/components/landing/heading';
import HeadingSmall from '@/components/landing/heading-small';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { viceGovernor } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { Official } from '@/types/officials';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Vice Governor', href: viceGovernor().url },
];

export default function ({ official }: { official: Official }) {
    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="Vice Governor"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/vice-governor.jpg"
        >
            <Heading title={official.name} />
            <HeadingSmall title="Vice Governor" />
            <div className="mb-5 grid grid-cols-1 place-items-center gap-5 md:grid-cols-5">
                <div className="relative col-span-2 h-90 w-full overflow-hidden rounded-2xl bg-white drop-shadow-2xl">
                    {/* Background image */}
                    <img
                        src="/images/officials/vice-governor/matthew-manotoc-marcos-with-bg.jpg"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Text content */}
                    <div className="absolute bottom-0 left-0 h-10 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center"></div>
                </div>
                <div className="col-span-3">
                    <p className="mb-5 font-roboto text-lg text-gray-800">
                        Hon. Matthew Marcos Manotoc is the Vice Governor of the Province of Ilocos Norte. Lorem ipsum dolor sit amet consectetur,
                        adipisicing elit. Ad libero, officia sed consectetur necessitatibus quas earum dolor saepe omnis explicabo enim minus id,
                        beatae vitae tempore eos reiciendis a aperiam? Ullam tempora excepturi eos provident voluptas dolore numquam delectus esse
                        itaque est impedit, dignissimos error officia voluptatum aliquam unde non explicabo? Odit quo, veritatis quae quam atque
                        debitis sapiente suscipit.{' '}
                    </p>
                    <p className="font-roboto text-lg text-gray-800">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quas iste cumque voluptatum reprehenderit dicta quaerat unde
                        voluptatibus debitis velit omnis in perferendis, laborum, quidem optio itaque, vero neque? Numquam, obcaecati!
                    </p>
                </div>
            </div>
            <div id="official">
                <h3 className="mb-2 font-roboto-slab text-2xl font-semibold text-light-blue dark:text-white">{official.name}</h3>
                <p className="font-roboto text-lg text-gray-800">{official.location}</p>
                <p className="font-roboto text-lg text-gray-800">{official.email || 'No Email'}</p>
                <p className="font-roboto text-lg text-gray-800">{official.phone || 'No Phone'}</p>
            </div>
        </PageLayoutLink>
    );
}
