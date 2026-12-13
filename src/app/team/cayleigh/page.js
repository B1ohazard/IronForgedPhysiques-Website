import CoachProfile from "../../../components/CoachProfile";
import { coaches } from "../../../lib/coaches";

export const metadata = {
  title: "Cayleigh Fowles",
  description: "Meet Cayleigh Fowles, 2026 South African Wellness overall champion, World Championships competitor, and online physique coach.",
};

export default function CayleighPage() {
  return <CoachProfile coach={coaches.find(({ id }) => id === "cayleigh")} />;
}
