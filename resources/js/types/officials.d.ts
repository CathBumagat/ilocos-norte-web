// one official
export interface Official {
    id: number;
    office_id: number;
    name: string;
    slug: string;
    nickname?: string;
    position: string;
    photo_path?: string;
    is_active: boolean;
}



// all officials
export type Officials = Official[];
