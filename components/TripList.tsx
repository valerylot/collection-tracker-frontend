"use client";

import { Trip } from "@/types/trips";
import { useState } from "react";
import TripCard from "./TripCard";

interface TripListProps{
    trips: Trip[];
}

const TripList = ({ trips }: TripListProps) => {

    const [error, setError] = useState("");


    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            {
                trips.map((trip) => (
                    <TripCard
                        key={trip.id}
                        id={trip.id}
                        city={trip.city}
                        country={trip.country}
                        days={trip.days}
                        hasVisited={trip.hasVisited}
                    />
                ))
            }
        </div>
    )
}

export default TripList