import { permanentRedirect } from "next/navigation";

// Directors and team are one page now
export default function DirectorsPage() {
  permanentRedirect("/team");
}
