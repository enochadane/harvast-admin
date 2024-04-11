import React, { useEffect } from "react";
import Head from "next/head";
import Header from "../components/Header";
import { useRecoilState } from "recoil";
import { loggedInState } from "@/recoil_state";
import LeadCreationStats from "@/components/LeadCreationStats";
import CollectiveConversionRate from "@/components/CollectiveConversionRate";
import DoorKnockingFrequency from "@/components/DoorKnockingFrequency";
import AverageLeads from "@/components/AverageLeads";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import LeadEfficiency from "@/components/LeadEfficiency";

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

        <div className="p-4 bg-white  mt-4 h-screen">
          <Tabs>
            <TabList>
              <Tab>Lead Efficiency</Tab>
              <Tab>Lead Generation Stats</Tab>
              <Tab>Collective Conversion Rate</Tab>
              <Tab>Door Knocking Frequency</Tab>
              <Tab>Average Leads</Tab>
            </TabList>

            <TabPanel>
              <LeadEfficiency />
            </TabPanel>
            <TabPanel>
              <LeadCreationStats />
            </TabPanel>
            <TabPanel>
              <CollectiveConversionRate />
            </TabPanel>
            <TabPanel>
              <DoorKnockingFrequency />
            </TabPanel>
            <TabPanel>
              <AverageLeads />
            </TabPanel>
          </Tabs>
        </div>
      </main>
    </>
  );
}

export default PerformanceMetrics;
