import { home } from '@/routes';
import {
    agriKaDito,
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
    missionVision,
    scholarship,
    viceGovernor,
} from '@/routes/landing';



// Define grouped links in one place
const groupedLinks = {
    government: [
        { title: 'History', href: history().url },
        { title: 'Governor', href: governor().url },
        { title: 'Vice Governor', href: viceGovernor().url },
        { title: 'Mission and Vision', href: missionVision().url },
        { title: 'Departments and Offices', href: route('landing.department-offices') },
        { title: 'Cities and Municipalities', href: citiesMunicipalities().url },
    ],
    services: [
        { title: 'Scholarship', href: scholarship().url },
        { title: 'Job Opportunities', href: jobOpportunities().url },
        { title: 'Agri Ka Dito', href: agriKaDito().url },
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
    { name: 'News', href: '#' },
    { name: 'Contact', href: '#' },
];

// Export shortcut links if needed
export const governmentLinks = groupedLinks.government;
export const servicesLinks = groupedLinks.services;
export const transparencyLinks = groupedLinks.transparency;
