import { agriKaDito, allServices, jobOpportunities, medicalServices, scholarship } from '@/routes/landing';

export const services = [
    {
        name: 'Scholarship',
        href: scholarship().url,
        imageSrc: '/images/hero/scholarship.jpg',
        description: 'Supporting Ilocano students through financial assistance for their education.',
    },
    {
        name: 'Job Opportunity',
        href: jobOpportunities().url,
        imageSrc: '/images/hero/job-opportunities.jpg',
        description: 'Connecting Ilocanos to career opportunities and employment support.',
    },
    {
        name: 'Agri ka Dito',
        href: agriKaDito().url,
        imageSrc: '/images/hero/agri-ka-dito.jpg',
        description: 'Strengthening agriculture to sustain communities.',
    },
    {
        name: 'Medical Services',
        href: medicalServices().url,
        imageSrc: '/images/hero/medical.jpg',
        description: 'Ensuring quality medical programs and services for every Ilocano.',
    },
    {
        name: 'All Services',
        href: allServices().url,
        imageSrc: '/images/hero/capitol_left.jpg',
        description: 'Explore all the services that Province of Ilocos Norte offers.',
    },
];
