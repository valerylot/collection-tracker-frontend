import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";


interface TripCardProps {
    id: number;
    city: string;
    country: string;
    days: number;
    hasVisited: boolean;
}

const TripCard = ({ id, city, country, days, hasVisited }: TripCardProps) => {
    return (
        /* this creates a card for each city */
            <Card>
                <CardHeader>
                    <CardTitle>
                        {city}, {country}
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <p>{days}</p>
                    <p>{hasVisited ? "Yes" : "No"}</p>
                    <Button>Visited</Button>
                    <Button variant={"destructive"}>Delete</Button>
                </CardContent>
            </Card>
    )
}

export default TripCard