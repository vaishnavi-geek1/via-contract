import { useGetUserDetailsQuery } from "@/store/features/api/apiSlice";
import { redirect } from "next/navigation";

export default function Home() {
  const { data: user } = useGetUserDetailsQuery(null);

  if (user?.data?.userRole?.id === 1) {
    redirect("/dashboard");
  } else if (user?.data?.userRole?.id === 3) {
    redirect("/restrict-access");
  }
}
