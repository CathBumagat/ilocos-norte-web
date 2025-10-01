import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { financialReport } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { FinancialReports } from '@/types/financial_reports';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Financial Reports', href: financialReport().url },
];

export default function FinancialReport({ financialReport }: { financialReport: FinancialReports[] }) {
    const [selectedYear, setSelectedYear] = useState(null);

    // Get distinct years
    const years = [...new Set(financialReport.map((r) => r.year))].sort((a, b) => b - a);

    // Filter reports based on selectedYear
    const filteredReports = selectedYear ? financialReport.filter((r) => r.year === selectedYear) : financialReport;
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="Financial Reports"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div className="mb-7">
                  <h2 className="mb-5 font-roboto-slab text-lg/6 font-bold text-light-blue">
                    View reports such as Annual Procurement Plan Summary by Office, Goods and Services, Infrastructure, Local Government Support Fund,
                    Share of Local Government Units from the Collection of Tobacco Excise Fund and Trust Fund Utilization.
                </h2>
                <div className="mb-6 flex flex-wrap gap-2">
                    <button
                        onClick={() => setSelectedYear(null)}
                        className={`rounded-lg border px-4 py-2 cursor-pointer ${
                            !selectedYear ? 'bg-light-blue text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        All
                    </button>
                    {years.map((year) => (
                        <button
                            key={year}
                            onClick={() => setSelectedYear(year)}
                            className={`rounded-lg border px-4 py-2 cursor-pointer ${
                                selectedYear === year ? 'bg-light-blue text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            {year}
                        </button>
                    ))}
                </div>
              
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left font-roboto-slab text-sm">
                        <thead className="bg-light-blue text-white">
                            <tr>
                                <th className=" px-4 py-2">Title</th>
                                <th className=" px-4 py-2">Year</th>
                                <th className=" px-4 py-2">Details</th>
                                <th className=" px-4 py-2">Link</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {filteredReports.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-4 py-3 text-center text-gray-500">
                                        No reports found
                                    </td>
                                </tr>
                            ) : (
                                filteredReports.map((report) => (
                                    <tr key={report.id} className="hover:bg-gray-50">
                                        <td className="border px-4 py-2 font-medium">{report.title}</td>
                                        <td className="border px-4 py-2">{report.year}</td>
                                        <td className="border px-4 py-2">{report.details}</td>
                                        <td className="border px-4 py-2 text-center">
                                            <a
                                                href={report.link}
                                                className="text-light-blue hover:underline"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                View
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageLayoutLink>
    );
}
