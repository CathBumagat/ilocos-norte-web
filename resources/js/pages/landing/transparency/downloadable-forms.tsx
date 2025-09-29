import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { downloadableForms } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Downloadable Forms', href: downloadableForms().url },
];

export default function DownloadableForms() {
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="Downloadable Forms"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/forms.jpg"
        >
            <div id="hrmo" className="mb-7">
                <h2 className="mb-2 font-bebas-neue text-2xl font-medium text-light-blue">Human Resource Management Office Forms</h2>
                <ul className="list-inside list-disc space-y-1.5">
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-CompensatoryTimeOff.docx"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Application for Compensatory Time Off (CTO)
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-CertificateofTravel.doc"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Certificate of Travel Completed
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-EmployeeIDCardForm.doc"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Employee ID Card Form
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-AttendanceSheet.docx"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Attendance Sheet
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-ApprovalRequestForm.doc"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Approval Request Form
                        </a>
                    </li>{' '}
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-CertificateofCOCEarned.docx"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Certificate of COC Earned
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-PersonnelRequestForm.doc"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Personnel Request Form
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-TimekeepingSlip.doc"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Official Business Time Keeping Slip/Travel Slip
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/HR-LeaveForm.xlsx"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Application for Leave
                        </a>
                    </li>
                </ul>
            </div>
            <div id="pact" className="mb-7">
                <h2 className="mb-2 font-bebas-neue text-2xl font-medium text-light-blue">Provincial Accounting Office</h2>
                <ul className="list-inside list-disc space-y-1.5">
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/PACT-DisbursementVoucher.xls"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Disbursement Voucher
                        </a>
                    </li>
                </ul>
            </div>{' '}
            <div id="budget" className="mb-7">
                <h2 className="mb-2 font-bebas-neue text-2xl font-medium text-light-blue">Provincial Budget Office</h2>
                <ul className="list-inside list-disc space-y-1.5">
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/Budget-ObligationRequest.xls"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Obligation Request
                        </a>
                    </li>
                </ul>
            </div>
            <div id="bac" className="mb-7">
                <h2 className="mb-2 font-bebas-neue text-2xl font-medium text-light-blue">Bids and Awards Committee</h2>
                <ul className="list-inside list-disc space-y-1.5">
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/BAC-PurchaseRequest.xls"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Purchase Request
                        </a>
                    </li>
                    <li>
                        <a
                            href="/downloads/forms/iso_forms/BAC-PurchaseOrder.xlsx"
                            download={true}
                            className="font-roboto text-lg text-gray-800 hover:text-light-blue"
                        >
                            Purchase Order
                        </a>
                    </li>
                </ul>
            </div>
        </PageLayoutLink>
    );
}
