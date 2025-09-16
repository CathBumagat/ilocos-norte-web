export interface Supplier {
    id: number;
    name: string;
    address: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface DocumentType {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
}

export interface Document {
    id: number;
    bac_id: number;
    type: string;
    date_added: Date;
    drive_link: string;
    contents: string;
    user_id: number;
    created_at: string;
    updated_at: string;
}

export interface BidAndAward {
    id: number;
    title: string;
    details: string;
    series: string;
    bac_supplier_id: number;
    user_id: number;
    supplier?: Supplier;
    documents?: Document[];
}
