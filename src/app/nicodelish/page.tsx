import { RestaurantPage } from "@/components/restaurant";
import SoupPairing from "./_components/soup-pairing";
import { content } from "./_content/site";

export default function NicoDelishPage() {
  return <RestaurantPage content={content} signature={<SoupPairing />} />;
}
