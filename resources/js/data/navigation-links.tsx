import { home } from '@/routes';
import {
    agriKaDito,
    allServices,
    aslgReport,
    bac,
    citiesMunicipalities,
    citizenCharter,
    departmentOffice,
    downloadableForms,
    ecologicalProfile,
    financialReport,
    governor,
    history,
    jobOpportunities,
    medicalServices,
    missionVision,
    news,
    scholarship,
    spMembers,
    viceGovernor,
} from '@/routes/landing';

// Define grouped links in one place
const groupedLinks = {
    government: [
        { title: 'History', href: history().url },
        { title: 'The Governor', href: governor().url },
        { title: 'The Vice Governor', href: viceGovernor().url },
        { title: 'SP Members', href: spMembers().url },
        { title: 'Mission and Vision', href: missionVision().url },
        { title: 'Departments and Offices', href: departmentOffice().url },
        { title: 'Cities and Municipalities', href: citiesMunicipalities().url },
    ],
    services: [
        { title: 'Scholarship', href: scholarship().url },
        { title: 'Job Opportunities', href: jobOpportunities().url },
        { title: 'Agri Ka Dito', href: agriKaDito().url },
        { title: 'Medical', href: medicalServices().url },
        { title: 'All Services', href: allServices().url },
    ],
    transparency: [
        { title: 'Bids and Awards', href: bac().url },
        { title: 'Financial Reports', href: financialReport().url },
        { title: 'Ecological Profile', href: ecologicalProfile().url },
        { title: 'Citizens Charter', href: citizenCharter().url },
        { title: 'ASLG Report', href: aslgReport().url },
        { title: 'Downloadable Forms', href: downloadableForms().url },
    ],
};

// Build main navigation dynamically
export const navigation = [
    { name: 'Home', href: home().url },
    { name: 'Government', children: groupedLinks.government },
    { name: 'Services', children: groupedLinks.services },
    { name: 'Transparency', children: groupedLinks.transparency },
    { name: 'News', href: news().url },
    { name: 'Contact', href: '#' },
];

// Export shortcut links if needed
export const governmentLinks = groupedLinks.government;
export const servicesLinks = groupedLinks.services;
export const transparencyLinks = groupedLinks.transparency;
