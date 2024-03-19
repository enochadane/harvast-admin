import React, { useEffect } from "react";
import Head from "next/head";
import Header from "../components/Header";
import { useRecoilState } from "recoil";
import { loggedInState } from "@/recoil_state";
import LeadCreationStats from "@/components/LeadCreationStats";
import CollectiveConversionRate from "@/components/CollectiveConversionRate";
import DoorKnockingFrequency from "@/components/DoorKnockingFrequency";
import AverageLeads from "@/components/AverageLeads";

function PerformanceMetrics() {
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  console.log("here");
  // eslint-disable-next-line react-hooks/rules-of-hooks
  //   useEffect(() => {
  //     if (!isLoggedIn) {
  //       window.location.href = "/";
  //     }
  //     // eslint-disable-next-line react-hooks/exhaustive-deps
  //   }, [isLoggedIn]);

  return (
    <>
      <Head>
        <title>Harvast | Performance Metrics</title>
        <meta name="description" content="Users List" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-gray-100 min-h-screen p-2">
        <Header title={"Performance Metrics"} />

        <div className="p-4  mt-4 grid grid-cols-2 gap-3 h-screen">
          <LeadCreationStats />
          <CollectiveConversionRate />
          <DoorKnockingFrequency />
          <AverageLeads />
        </div>
      </main>
    </>
  );
}

export default PerformanceMetrics;
