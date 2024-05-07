import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { addDays, format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "../ui/button";
import axios from "axios";
import { useRecoilState } from "recoil";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import { Badge } from "../ui/badge";
import moment from "moment";
import LoadingComponent from "../LoadingComponent";

const CollectiveLeadEfficiency = () => {
  const [token, setToken] = useRecoilState(jwtToken);
  const [env, setEnv] = useRecoilState(environment);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [date, setDate] = useState({
    from: new Date(),
    to: addDays(new Date(), 7),
  });

  const collectiveLeadConversionUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/collectiveLeadEfficiency"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/collectiveLeadEfficiency";

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [collectiveLeadEfficiency, setCollectiveLeadEfficiency] = useState([]);
  const [allLeads, setAllLeads] = useState(0);
  const [hotLeads, setHotLeads] = useState(0);
  const [warmLeads, setWarmLeads] = useState(0);
  const [coldLeads, setColdLeads] = useState(0);
  const [totalLeads, setTotalLeads] = useState(0);
  const [selectedButton, setSelectedButton] = useState("allTime");

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = "/";
    }
    return () => {
      //   console.log("unmounting");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, environment]);

  const getCollectiveLeadEfficiency = async () => {
    let fullUrl =
      collectiveLeadConversionUrl +
      `?startDate=${startDate}&endDate=${endDate}`;

    if (selectedButton == "allTime") {
      fullUrl = collectiveLeadConversionUrl;
    }
    setLoading(true);
    await axios
      .get(fullUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(({ data }) => {
        // console.log(data);
        setCollectiveLeadEfficiency(data.collectiveLeadEfficiencyData);
        var response = data.collectiveLeadEfficiencyData;
        setAllLeads(response.allLeads);
        setHotLeads(response.hotLeads);
        setColdLeads(response.coldLeads);
        setWarmLeads(response.warmLeads);
        setTotalLeads(response.totalLeads);

        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        if (err.response && err.response.status === 401) {
          alert("Session expired. Please login again");

          setIsLoggedIn(false);
          setToken("");
          window.location.href = "/";
        }
      });
  };

  useEffect(() => {
    getCollectiveLeadEfficiency();
  }, []);

  const dateButtonSelected = (button) => {
    if (button === "dateRange" && selectedButton == "dateRange") {
      setSelectedButton("");
    } else {
      setSelectedButton(button);

      var start = "";
      var end = "";

      if (button === "allTime") {
        // use the above values
        setStartDate(start);
        setEndDate(end);
        triggerDataRefresh();
      }

      if (button === "wtd") {
        // get start of Week
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("week").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        triggerDataRefresh();
      }

      if (button === "mtd") {
        // get start of Month
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("month").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        triggerDataRefresh();
      }

      if (button === "ytd") {
        start = moment().startOf("year").format("YYYY-MM-DD");
        end = moment().format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        triggerDataRefresh();
      }

      if (button === "lastYear") {
        start = moment()
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        end = moment().subtract(1, "year").endOf("year").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        triggerDataRefresh();
      }
    }
  };

  const triggerDataRefresh = () => {
    getCollectiveLeadEfficiency();
  };

  const handleDateRangeSelect = (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
      getCollectiveLeadEfficiency();
    }
  };

  return (
    <div className="pb-6 ">
      <div className="py-3">
        <div className="flex justify-between">
          <h1>COLLECTIVE LEAD EFFICIENCY</h1>
          <div className="flex space-x-3">
            <Button
              className={`${
                selectedButton == "allTime" ? "bg-blue-500" : "bg-black"
              }`}
              onClick={() => dateButtonSelected("allTime")}
            >
              All Time
            </Button>
            <Button
              className={`${
                selectedButton == "dateRange" ? "bg-blue-500" : "bg-black"
              }`}
              onClick={() => {
                dateButtonSelected("dateRange");
              }}
            >
              {selectedButton == "dateRange" ? "Hide" : "Show"} Date Range
            </Button>
            {selectedButton !== "dateRange" && (
              <>
                <Button
                  className={`${
                    selectedButton == "wtd" ? "bg-blue-500" : "bg-black"
                  }`}
                  onClick={() => dateButtonSelected("wtd")}
                >
                  WTD
                </Button>
                <Button
                  className={`${
                    selectedButton == "mtd" ? "bg-blue-500" : "bg-black"
                  }`}
                  onClick={() => dateButtonSelected("mtd")}
                >
                  MTD
                </Button>
                <Button
                  className={`${
                    selectedButton == "ytd" ? "bg-blue-500" : "bg-black"
                  }`}
                  onClick={() => dateButtonSelected("ytd")}
                >
                  YTD
                </Button>
                <Button
                  className={`${
                    selectedButton == "lastYear" ? "bg-blue-500" : "bg-black"
                  }`}
                  onClick={() => dateButtonSelected("lastYear")}
                >
                  Last Year
                </Button>
              </>
            )}
            {selectedButton == "dateRange" && (
              <div className={cn("grid gap-2", "")}>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant={"outline"}
                      className={cn(
                        "w-[300px] justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(date.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={date?.from}
                      selected={date}
                      onSelect={handleDateRangeSelect}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-3 pt-1">
        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingComponent />
            ) : (
              <h2 className="text-2xl">
                {totalLeads == 0 ? 0 : (allLeads / totalLeads).toFixed(2)}%
              </h2>
            )}
          </CardContent>
          <CardFooter>
            {!loading && <Badge variant="outline">{allLeads}</Badge>}
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Hot Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingComponent />
            ) : (
              <h2 className="text-2xl">
                {totalLeads == 0 ? 0 : (hotLeads / totalLeads).toFixed(2)}%
              </h2>
            )}
          </CardContent>
          <CardFooter>
            {!loading && <Badge variant="outline">{hotLeads}</Badge>}
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Warm Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingComponent />
            ) : (
              <h2 className="text-2xl">
                {totalLeads == 0 ? 0 : (warmLeads / totalLeads).toFixed(2)}%
              </h2>
            )}
          </CardContent>
          <CardFooter>
            {!loading && <Badge variant="outline">{warmLeads}</Badge>}
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Cold Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingComponent />
            ) : (
              <h2 className="text-2xl">
                {totalLeads == 0 ? 0 : (coldLeads / totalLeads).toFixed(2)}%
              </h2>
            )}
          </CardContent>
          <CardFooter>
            {!loading && <Badge variant="outline">{coldLeads}</Badge>}
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <LoadingComponent />
            ) : (
              <h2 className="text-2xl">{totalLeads}</h2>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CollectiveLeadEfficiency;
