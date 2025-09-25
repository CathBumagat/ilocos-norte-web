import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { history } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'History', href: history().url },
];

export default function () {
    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="History"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div id="history" className="my-8">
                <h2 className="mb-4 text-center font-bebas-neue text-4xl text-primary-blue dark:text-white">ILOCOS NORTE BRIEF HISTORY</h2>
                <p className="mb-5 indent-8 font-roboto-slab text-lg text-gray-800">
                    Long before the coming of the Spaniards, there already existed an extensive region consisting of the present provinces of Ilocos
                    Norte, Ilocos Sur, Abra and La Union renowned for its gold mines. Merchants from Japan and China would often visit the area to
                    trade gold with beads, ceramics and silk. The inhabitants of the region, believed to be of Malay origin, called their place
                    “samtoy”, from “sao mi toy, which literally meant “our language”.
                </p>
            </div>
            <div id="samtoy" className="my-10">
                <h2 className="mb-4 text-center font-bebas-neue text-5xl text-primary-blue dark:text-white">Samtoy</h2>
                <p className="mb-5 indent-8 font-roboto-slab text-lg text-gray-800">
                    In 1571, when the Spanish conquistadors had Manila more or less under their control, they began looking for new sites to conquer.
                    Legaspi’s grandson, Juan de Salcedo, volunteered to lead one of these expeditions. Together with 8 armed boats and 45 men, the 22
                    year old voyager headed north.
                </p>
                <p className="indent-8 font-roboto-slab text-lg text-gray-800">
                    On June 13, 1572, Salcedo and his men landed in Vigan and then proceeded towards Laoag, Currimao and Badoc. As they sailed along
                    the coast, they were surprised to see numerous sheltered coves (“looc”) where the locals lived in harmony. As a result, they named
                    the region “Ylocos” and its people “Ylocanos”.
                </p>
            </div>
            <div id="ylocos" className="my-10">
                <h2 className="mb-4 text-center font-bebas-neue text-5xl text-primary-blue dark:text-white">Ylocos</h2>
                <p className="mb-5 indent-8 font-roboto-slab text-lg text-gray-800">
                    As the Christianization of the region grew, so did the landscape of the area. Vast tracks of land were utilized for churches and
                    bell towers in line with the Spanish mission of “bajo las campanas”. In the town plaza, it was not uncommon to see garrisons under
                    the church bells. The colonization process was slowly being carried out.
                </p>
                <p className="mb-5 indent-8 font-roboto-slab text-lg text-gray-800">
                    The Spanish colonization of the region, however, was never completely successful. Owing to the abusive practices of many
                    Augustinian friars, a number of Ilocanos revolted against their colonizers. Noteworthy of these were the Dingras uprising (1589)
                    and Pedro Almasan revolt (San Nicolas, 1660). In 1762, Diego Silang led a series of battles aimed at freeing the Ilocanos from the
                    Spanish yoke. When he died from an assassin’s bullet, his widow Gabriela continued the cause. Unfortunately, she too was captured
                    and hanged. In 1807, the sugar cane (“basi”) brewers of Piddig rose up in arms to protest the government’s monopoly of the wine
                    industry. In 1898, the church excommunicated Gregorio Aglipay for refusing to cut off ties with the revolutionary forces of Gen.
                    Emilio Aguinaldo. Unperturbed, he established the “Iglesia Filipina Independiente”. Aglipay’s movement and the national sentiment
                    it espoused helped restore the self-respect of many Filipinos.
                </p>
                <p className="indent-8 font-roboto-slab text-lg text-gray-800">
                    “The great increase in population from 1715 to 1818 from 18,980 to 282,845 made the administration of the province very difficult.
                    Due to the excessive monopolies and forced labor, there were several uprisings: first by the people of Dingras in 1589; one that
                    was led by Pedro Almazan in 1616; the revolt of Diego Silang in 1762-1763; by Ambaristo in 1788; by Pedro Mateo in 1808 and
                    uprising of Sarrat in 1815. For this reason, the division of the Ilocos into two provinces was recommended by the local
                    authorities. On February 2, 1818, a Spanish Royal Decree was promulgated dividing the Province of Ilocos Norte from Ilocos Sur.
                    Laoag City, which was then the biggest center of population, was made the capital of Ilocos Norte.”
                </p>
            </div>
        </PageLayoutLink>
    );
}
