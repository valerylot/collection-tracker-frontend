import TripList from "@/components/TripList";
import { getTrips } from "@/dataservices/dataservices";


export default async function Home() {

  const trips = await getTrips();


  return (
    <main className="mx-auto">
      <h1 className="text-4xl text-sky-700 font-bold my-5 text-center ">Val's Trip Collection</h1>
      <TripList trips={trips} />
    </main>
  );
}
