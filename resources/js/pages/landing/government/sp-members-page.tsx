import Heading from '@/components/landing/heading';
import Section from '@/components/landing/section';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { spMembers } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

interface Member {
    name: string;
    slug: string;
    position: string;
    office: string;
}

export default function ({ member }: { member: Member }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Home', href: home().url },
        { title: 'SP Members', href: spMembers().url },
        { title: member.name, href: spMembers().url },
    ];

    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="SP Members"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div className="">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="flex-shrink-0">
                        <img
                            src="/images/officials/sp-members/joefrey-saguid.png"
                            alt="Joefrey P. Saguid"
                            className="h-90 w-full object-contain"
                            loading="lazy"
                        />
                    </div>

                    <div className="">
                        <Heading title={member.name} />
                        <p className="text-gray-600">Provincial Board Member, District II (Solsona & Marcos)</p>
                        <p className="text-gray-600">
                            <span className="font-semibold">Term:</span> 2025–2028
                        </p>

                        <p className="font-medium text-blue-700 italic">“Just Public Service”</p>
                        <div className="mt-4 space-y-4">
                            <Section title="Committee Roles">
                                <ul className="list-inside list-disc space-y-1 text-gray-700">
                                    <li>Agriculture, Cooperative and Livelihood</li>
                                    <li>Human Rights</li>
                                    <li>Good Government / Public Ethics and Accountability</li>
                                    <li>Corporate Affairs and Special Projects</li>
                                </ul>
                            </Section>

                            <Section title="Professional Background">
                                <ul className="list-inside list-disc space-y-1 text-gray-700">
                                    <li>1994–2007: Barangay Chairman</li>
                                    <li>2002–2007: President – Association of Barangay Captains</li>
                                    <li>2013–2019: Municipal Vice Mayor – Dingras</li>
                                    <li>2019–2025: Municipal Mayor – Dingras</li>
                                    <li>2025–Present: Provincial Board Member</li>
                                </ul>
                            </Section>

                            <Section title="Educational Background">
                                <p className="text-gray-700">Bachelor’s Degree</p>
                            </Section>
                            <Section title="Legislative Experience">
                                <p className="text-gray-700">2013–2019 as Presiding Officer at Dingras, Ilocos Norte</p>
                            </Section>

                            <Section title="Advocacy & Priorities">
                                <p className="text-gray-700">
                                    Promotes sustainable agriculture, farmer support programs, innovation and technology adoption, and collaboration
                                    to strengthen the agricultural sector.
                                </p>
                            </Section>

                            <Section title="Major Achievements">
                                <ul className="list-inside list-disc space-y-1 text-gray-700">
                                    <li>Two-time Seal of Good Local Governance awardee</li>
                                    <li>Subaybayani Awardee (Dingras)</li>
                                </ul>
                            </Section>

                            <Section title="Contact Information">
                                <p className="text-gray-700">
                                    <span className="font-medium">Email:</span> joefsaguid@ilocosnorte.gov.ph <br />
                                    dingrasagbiag.jps@gmail.com
                                </p>
                                <p className="text-gray-700">
                                    <span className="font-medium">Office:</span> 2F, Provincial Capitol, JP Rizal St., Brgy. 10, Laoag City
                                </p>
                                <p className="text-gray-700">
                                    <span className="font-medium">Facebook:</span>{' '}
                                    <a href="https://www.facebook.com/theActionMan/" target="_blank" className="text-blue-600 hover:underline">
                                        Joefrey P. Saguid
                                    </a>
                                </p>
                            </Section>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayoutLink>
    );
}
