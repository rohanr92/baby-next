import Banner from "@/components/layout/Banner";
import HomeProducts from "@/components/layout/HomeProducts";
import Session from "@/components/Session";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main>
        <Banner></Banner>
        <HomeProducts></HomeProducts>
        <Session></Session>
      </main>
    </div>
  );
}
