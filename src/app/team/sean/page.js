import CoachProfile from "../../../components/CoachProfile";
import { coaches } from "../../../lib/coaches";

export const metadata = {
  title: "Sean Fowles",
  description: "Meet Sean Fowles, 2026 South African Classic Bodybuilding overall champion and online physique coach.",
};

export default function SeanPage() {
  return <CoachProfile coach={coaches.find(({ id }) => id === "sean")} />;
}
