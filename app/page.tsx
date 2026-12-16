import TripList from "@/components/TripList";
import { getTrips } from "@/dataservices/dataservices";


export default async function Home() {

  const trips = await getTrips();


  return (
    <main>
      <h1>Val's Trip Collection</h1>
      <TripList trips={trips} />
    </main>
  );
}
