import { RestaurantPage } from "@/components/restaurant";
import PlateBuilder from "./_components/plate-builder";
import { content } from "./_content/site";

export default function KilimanjaroPage() {
  return <RestaurantPage content={content} signature={<PlateBuilder />} />;
}
