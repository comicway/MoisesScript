"use client";
import dynamic from "next/dynamic";

const LandingDisenoUxUi = dynamic(
  () => import("../../Components/LandingPages/LandingDisenoUxUi"),
  {
    ssr: false,
    loading: () => (
      <div className="container mx-auto mt-28 text-azulbrillante font-Oswald text-center">
        Cargando...
      </div>
    ),
  }
);

export default function LandingDisenoUxUiClient() {
  return <LandingDisenoUxUi />;
}
