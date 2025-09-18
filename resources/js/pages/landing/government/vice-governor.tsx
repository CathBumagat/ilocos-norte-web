import Heading from '@/components/landing/heading';
import HeadingSmall from '@/components/landing/heading-small';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { viceGovernor } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { Office } from '@/types/office';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Vice Governor', href: viceGovernor().url },
];

export default function ({ office }: { office: Office }) {
    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="Vice Governor"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <Heading title={office.head} />
            <HeadingSmall title="Vice Governor" />
            <div className="mb-5 grid grid-cols-2 gap-5">
                <img
                    src="/images/officials/vice-governor.jpg"
                    alt="Hon. Matthew Marcos Manotoc"
                    className="relative size-100 rounded-4xl object-cover drop-shadow-lg md:size-120"
                />
                <div>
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
            <div id="office">
                <h3 className="mb-2 font-roboto-slab text-2xl font-semibold text-light-blue dark:text-white">{office.name}</h3>
                <p className="font-roboto text-lg text-gray-800">{office.location}</p>
                <p className="font-roboto text-lg text-gray-800">{office.email || 'No Email'}</p>
                <p className="font-roboto text-lg text-gray-800">{office.phone || 'No Phone'}</p>
            </div>
        </PageLayout>
    );
}
