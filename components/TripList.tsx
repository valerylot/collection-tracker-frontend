"use client";

import { Trip } from "@/types/trips";
import { useState } from "react";
import TripCard from "./TripCard";
import { updateTrip } from "@/dataservices/dataservices";

interface TripListProps{
    trips: Trip[];
}

const TripList = ({ trips: startingTrips }: TripListProps) => {
    const [trips, setTrips] = useState<Trip[]>(startingTrips);
    const [error, setError] = useState("");

    //toggles button for visited or not.  
    const handleToggle = async (trip: Trip) => {
        try {
            const updatedTrip = {
                city: trip.city,
                country: trip.country,
                days: trip.days,
                hasVisited: !trip.hasVisited
            };

            const savedTrip = await updateTrip(trip.id, updatedTrip);

            // this maps through each item, if the button of the card with the id matches, it will change to the opposite of what it was
            setTrips(trips.map((t) => 
                t.id === trip.id ? savedTrip : t
            ));


        } catch (error) {
            setError("Unable to update trip.");
        }
    }


    if (error) {
        return <p>{error}, Unable to load collection of trips.</p>
    }

    return (
        <div className="grid grid-cols-2 gap-10 mb-10">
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
                        onToggle={() => handleToggle(trip)}
                    />
                ))
            }
        </div>
    )
}

export default TripList