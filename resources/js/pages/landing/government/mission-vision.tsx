import HeadingSmall from '@/components/landing/heading-small';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { missionVision } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Mission and Vision', href: missionVision().url },
];
type MissionVisionItem = {
    ilocano: string;
    english: string;
};

const missionItems: MissionVisionItem[] = [
    {
        ilocano: 'Narimat nga arapaap, intay’ amin maragpat!',
        english: 'A brighter future, we can all achieve!',
    },
];
const visionItems: MissionVisionItem[] = [
    {
        ilocano: 'Sapasap a salun-at',
        english: 'Accessible healthcare for all',
    },
    {
        ilocano: 'Narimat nga aglawlaw',
        english: 'A brighter environment',
    },
    {
        ilocano: 'Agtultuloy nga tulong para mannalon ken mangngalap',
        english: 'Continuing assistance to farmers and fisherfolks',
    },
    {
        ilocano: 'Naurnos a transportasion',
        english: 'Organized transportation',
    },
    {
        ilocano: 'Adadu a pagpuonan ken naruay a panggedan',
        english: 'More investments and jobs',
    },
];

export default function () {
    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="Mission and Vision"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol_left.jpg"
        >
            <div id="mission" className="mt-8 text-center">
                <HeadingSmall title="Mission" className="text-center" />
                {missionItems.map((item, idx) => (
                    <div key={idx} className="mb-4">
                        <p className="font-roboto-slab text-2xl font-medium text-gray-700">{item.ilocano}</p>
                        <p className="font-roboto-slab">({item.english})</p>
                    </div>
                ))}
            </div>
            <div id="vision" className="mt-8 text-center">
                <HeadingSmall title="Vision" className="text-center" />
                {visionItems.map((item, idx) => (
                    <div key={idx} className="mb-4">
                        <p className="font-roboto-slab text-2xl font-medium text-gray-700">{item.ilocano}</p>
                        <p className="font-roboto-slab">({item.english})</p>
                    </div>
                ))}
            </div>
        </PageLayoutLink>
    );
}
