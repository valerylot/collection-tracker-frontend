"use client";

import { getTrips } from "@/dataservices/dataservices";
import { Trip } from "@/types/trips";
import { useEffect, useState } from "react";
import TripCard from "./TripCard";

const TripList = () => {

    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadTrip = async () => {
            try {
                const data = await getTrips();

                setTrips(data);
                setLoading(false);
            } catch (error) {
                setError("Unable to load trips.")
            }
        };

        loadTrip();
    }, []);

    if (loading) {
        return <p>Loading trips...</p>
    }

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