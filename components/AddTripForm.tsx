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

    //this function is what will run when the form button is pressed
    const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();

        const trip: NewTrip = {
            city: city,
            country: country,
            days: Number(days),
            hasVisited: hasVisited
        }

        try {
            const savedTrip = await addTrip(trip);

            //this re-routes to the homepage with the updated list and clears the form when you go back to the add page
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
        <div className="text-center">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="City"
                    onChange={(event) => setCity(event.target.value)}
                    required
                    className="border-2 border-blue-900 p-2 rounded-lg mx-5 mb-5"
                />
                <input
                    type="text"
                    placeholder="Country"
                    onChange={(event) => setCountry(event.target.value)}
                    required
                    className="border-2 border-blue-900 p-2 rounded-lg mx-5 mb-5"

                />
                <input
                    type="number"
                    placeholder="Days of Visit"
                    onChange={(event) => setDays(Number(event.target.value))}
                    required
                    className="border-2 border-blue-900 p-2 rounded-lg mx-5 mb-5"

                /><br/>
                <label>Have you already visited? Check for YES </label>
                <input
                    type="checkbox"
                    placeholder="Have Visited?"
                    onChange={(event) => setHasVisited(event.target.checked)}
                    className="mx-2"
                /><br/>
                <Button type="submit" className="hover:bg-sky-600 my-5">Add Trip to Collection</Button>
            </form>
        </div>

    )
}

export default AddTripForm