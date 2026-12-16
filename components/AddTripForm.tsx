"use client";

import { addTrip } from "@/dataservices/dataservices";
import { NewTrip } from "@/types/trips";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "./ui/button";

const AddTripForm = () => {

    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [days, setDays] = useState<number>(1);
    const [hasVisited, setHasVisited] = useState(false);

    const router = useRouter();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>):Promise<void> => {
        event.preventDefault();

        const trip: NewTrip = {
            city: city,
            country: country,
            days: Number(days),
            hasVisited: hasVisited
        }

        try {
            const savedTrip = await addTrip(trip);

            router.push("/");
            setCity("");
            setCountry("");
            setDays(1);
            setHasVisited(false);

        } catch (error) {
            console.error("Unable to save the trip. Check the console.");
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="City"
                    onChange={(event) => setCity(event.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Country"
                    onChange={(event) => setCountry(event.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Days of Visit"
                    onChange={(event) => setDays(Number(event.target.value))}
                    required
                />
                <input
                    type="checkbox"
                    placeholder="Have Visited?"
                    onChange={(event) => setHasVisited(event.target.checked)}
                />
                <Button type="submit">Add Trip to Collection</Button>
            </form>
        </div>

    )
}

export default AddTripForm