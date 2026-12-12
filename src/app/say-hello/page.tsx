import { redirect } from "next/navigation";

export default function SayHelloRedirect() {
  redirect("/#contact");
}
