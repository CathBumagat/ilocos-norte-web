import {
    agriKaDito,
    aslgReport,
    bac,
    citizenCharter,
    downloadableForms,
    ecologicalProfile,
    financialReport,
    jobOpportunities,
    scholarship,
} from '@/routes/landing';

export const navigation = [
    {
        name: 'Government',
        children: [{ name: 'History', href: '#' }, { name: 'Department and Offices' }, { name: 'City and Municipalities' }],
    },
    {
        name: 'Services',
        children: [
            { name: 'Scholarship', href: scholarship().url },
            { name: 'Job Opportunities', href: jobOpportunities().url },
            { name: 'Agri Ka Dito', href: agriKaDito().url },
        ],
    },
    {
        name: 'Transparency',
        children: [
            { name: 'Bids and Awards', href: bac().url },
            { name: 'Financial Reports', href: financialReport().url },
            { name: 'Ecological Profile', href: ecologicalProfile().url },
            { name: 'Citizens Charter', href: citizenCharter().url },
            { name: 'ASLG Report', href: aslgReport().url },
            { name: 'Downloadable Forms', href: downloadableForms().url },
        ],
    },
    { name: 'News', href: '#' },
    { name: 'Contact', href: '#' },
];

export const transparencyLinks = [
    { title: 'Bids and Awards', href: bac().url },
    { title: 'Financial Reports', href: financialReport().url },
    { title: 'Ecological Profile', href: ecologicalProfile().url },
    { title: 'Citizens Charter', href: citizenCharter().url },
    { title: 'ASLG Report', href: aslgReport().url },
    { title: 'Downloadable Forms', href: downloadableForms().url },
];

export const servicesLinks = [
    { title: 'Scholarship', href: scholarship().url },
    { title: 'Job Opportunities', href: jobOpportunities().url },
    { title: 'Agri Ka Dito', href: agriKaDito().url },
];
