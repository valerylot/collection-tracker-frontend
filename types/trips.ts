export interface Trip {
    id: number;
    city: string;
    country: string;
    days: number;
    hasVisited: boolean;
}


export interface NewTrip{
    city: string;
    country: string;
    days: number;
    hasVisited: boolean;
}