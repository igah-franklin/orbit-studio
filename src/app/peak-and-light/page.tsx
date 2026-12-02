import { RestaurantPage } from "@/components/restaurant";
import DayArc from "./_components/day-arc";
import { content } from "./_content/site";

export default function PeakAndLightPage() {
  return <RestaurantPage content={content} signature={<DayArc />} />;
}
