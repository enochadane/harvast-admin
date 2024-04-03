import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import DataTable from "react-data-table-component";
import { useRecoilState } from "recoil";
import { environment, jwtToken } from "@/recoil_state";
import axios from "axios";
import moment from "moment";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { addDays, format } from "date-fns";
import LoadingComponent from "../LoadingComponent";
import { Input } from "@/components/ui/input";

const IndividualLeadEfficiency = () => {
  const [token, setToken] = useRecoilState(jwtToken);
  const [env, setEnv] = useRecoilState(environment);
  const [searchTerm, setSearchTerm] = useState("");

  const individualLeadConversionUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/individualLeadEfficiency"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/individualLeadEfficiency";

  const [startDate, setStartDate] = useState(
    moment().subtract(3, "years").startOf("month").format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(
    moment().endOf("month").format("YYYY-MM-DD")
  );
  const [date, setDate] = useState({
    from: new Date(),
    to: addDays(new Date(), 7),
  });
  const [loading, setLoading] = useState(true);
  const [dataSet, setDataSet] = useState([]);
  const [perPage, setPerPage] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedButton, setSelectedButton] = useState("allTime");

  const getIndividualLeadEfficiency = async () => {
    setLoading(true);
    await axios
      .get(
        individualLeadConversionUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${currentPage}&pageSize=${perPage}&agentName=${searchTerm}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        console.log(data);
        setDataSet(data.individualLeadEfficiencyData);

        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      getIndividualLeadEfficiency();
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  useEffect(() => {
    getIndividualLeadEfficiency();
  }, []);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDateRangeSelect = (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
      getIndividualLeadEfficiency();
    }
  };

  const dateButtonSelected = (button) => {
    if (button === "dateRange" && selectedButton == "dateRange") {
      setSelectedButton("");
    } else {
      setSelectedButton(button);

      var start = "";
      var end = "";

      if (button === "allTime") {
        start = moment()
          .subtract(5, "years")
          .startOf("month")
          .format("YYYY-MM-DD");
        end = moment().endOf("month").format("YYYY-MM-DD");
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
    }
  };

  const triggerDataRefresh = () => {
    getIndividualLeadEfficiency();
  };

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.firstName + " " + row.lastName,
    },
    {
      name: "All",
      selector: (row) => row.all_leads,
    },
    {
      name: "Hot ",
      selector: (row) => row.hot_leads,
    },
    {
      name: "Warm ",
      selector: (row) => row.warm_leads,
    },
    {
      name: "Cold ",
      selector: (row) => row.cold_leads,
    },
    {
      name: "Total ",
      selector: (row) => row.hot_leads + row.warm_leads + row.cold_leads,
    },
  ];

  return (
    <div>
      <div className="py-3">
        <div className="flex justify-between items-center">
          <h1>INDIVIDUAL LEAD EFFICIENCY</h1>
          <div className="flex space-x-3 items-center">
            <Input
              type="text"
              placeholder="Search by name"
              value={searchTerm}
              onChange={handleChange}
            />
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
      <div>
        {loading ? (
          <LoadingComponent />
        ) : (
          <DataTable
            columns={columns}
            data={dataSet}
            pagination
            //   paginationServer
            //   paginationTotalRows={totalRows}
            //   paginationPerPage={perPage}
            //   onChangeRowsPerPage={handlePerRowsChange}
            //   onChangePage={handlePageChange}
            fixedHeader
            className="h-full"
          />
        )}
      </div>
    </div>
  );
};

export default IndividualLeadEfficiency;
