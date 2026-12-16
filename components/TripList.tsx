"use client";

import { Trip } from "@/types/trips";
import { useState } from "react";
import TripCard from "./TripCard";
import { start } from "repl";

interface TripListProps{
    trips: Trip[];
}

const TripList = ({ trips: startingTrips }: TripListProps) => {
    const [trips, setTrips] = useState<Trip[]>(startingTrips);
    const [error, setError] = useState("");


    if (error) {
        return <p>{error}, Unable to load collection of trips.</p>
    }

    return (
        <div>
            {
                /* this maps through each element in the array so that each city gets its own card */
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