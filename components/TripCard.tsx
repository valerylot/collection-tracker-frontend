import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";


interface TripCardProps {
    id: number;
    city: string;
    country: string;
    days: number;
    hasVisited: boolean;
    onToggle: () => void;
    onDelete: () => void;
}

const TripCard = ({ id, city, country, days, hasVisited, onToggle, onDelete }: TripCardProps) => {


    return (
        /* this creates a card for each city */
        <Card className="w-auto h-auto sm:w-100 sm:h-50 flex flex-col justify-between border-2 border-blue-900">
            <CardHeader>
                <CardTitle className="font-bold text-3xl">
                    {city}, {country}
                </CardTitle>
            </CardHeader>

            <CardContent>
                <p className="text-lg">Duration of Trip: <span className="font-semibold"> {days} days</span></p>
                <p className="text-lg">Already Visited? <span className="font-semibold">{hasVisited ? "Yes" : "No"}</span></p>
                <div className="flex justify-between">
                    <Button onClick={onToggle} className={`h-10 font-bold border-black ${hasVisited === true ? "bg-amber-600" : "bg-blue-500"}`}>{hasVisited ? "Mark As Not Visited" : "Mark As Visited"}</Button>
                    <Button onClick={onDelete} variant={"destructive"} className="h-10 font-bold border-red-600">Delete</Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default TripCard