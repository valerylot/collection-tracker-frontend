"use client";

import { addTrip, getTrips } from "@/dataservices/dataservices";
import { NewTrip } from "@/types/trips";
import { useRouter } from "next/navigation";
import { SubmitEvent, useState } from "react";
import { Button } from "./ui/button";

const AddTripForm = () => {

    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [days, setDays] = useState<number>(1);
    const [hasVisited, setHasVisited] = useState(false);

    const router = useRouter();

    //this function is what will run when the form button is pressed
    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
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
            router.refresh();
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
                    min="1"
                    placeholder="Days of Visit"
                    onChange={(event) => setDays(Number(event.target.value))}
                    required
                    className="border-2 border-blue-900 p-2 rounded-lg mx-5 mb-5"

                /><br/>
                <span>Have you already visited?</span>
                <select 
                    className="border-2 border-blue-900 rounded-sm mx-2 p-1"
                    value={hasVisited.toString()}
                    onChange={(event) => setHasVisited(event.target.value === "true")}
                >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                </select><br/>
                <Button type="submit" className="hover:bg-sky-600 my-5 bg-blue-900">Add Trip to Collection</Button>
            </form>
        </div>

    )
}

export default AddTripForm