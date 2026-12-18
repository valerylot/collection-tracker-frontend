"use server"
import { NewTrip, Trip } from "@/types/trips";
import { revalidatePath } from "next/cache";

const baseURL = "https://vlottripsapi-c8cfhsejdfcxbbf9.westus3-01.azurewebsites.net/api/trip";

//the fetches happen here in dataservices

export const getTrips = async (): Promise<Trip[]> => {
    console.log("get fetch")
    const response = await fetch(baseURL, {
        cache:"no-store"
    });

    if(!response.ok){
        throw new Error("Failed to get trips.");
    };

    const data: Trip[] = await response.json();
    return data;
};

export const addTrip = async (newTrip: NewTrip): Promise<Trip> => {
    const response = await fetch(baseURL + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newTrip)
    });

    if(!response.ok){
        throw new Error("Trip was not added.");
    };

    const data: Trip = await response.json();
    revalidatePath("/")
    return data;
};

export const deleteTrip = async (id: number): Promise<void> => {
    console.log(id)
    const response = await fetch(baseURL + "/delete/" + id,{
        method: "DELETE"
    });

    if(!response.ok){
        throw new Error("Trip was not deleted.");
    }
    
    revalidatePath("/")
};

export const updateTrip = async (id: number, updatedTrip: NewTrip): Promise<Trip> => {
    const response = await fetch(baseURL + "/update/" + id,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedTrip)
    });

    if(!response.ok){
        throw new Error("Trip was not updated.");
    }
    
    revalidatePath("/")

    const data: Trip = await response.json();
    return data;
};