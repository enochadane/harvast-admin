import { environment, jwtToken, loggedInState } from "@/recoil_state";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import { IoIosSearch } from "react-icons/io";
import moment from "moment";
import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { addDays, format } from "date-fns";

const LeadCreationStats = () => {
  const [perPage, setPerPage] = useState(25);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [token, setToken] = useRecoilState(jwtToken);

  const [startDate, setStartDate] = useState(
    moment().subtract(1, "months").startOf("month").format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));
  const [totalRows, setTotalRows] = useState(0);
  const [dataSets, setDatasets] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedButton, setSelectedButton] = useState("");

  const [date, setDate] = useState({
    from: moment().subtract(1, "months").startOf("month").format("YYYY-MM-DD"),
    to: moment().format("YYYY-MM-DD"),
  });

  const leadCreationUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/leadCreation"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/leadCreation";

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = "/";
    }
    return () => {
      console.log("unmounting");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, environment]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      getLeadCreationStats(1, perPage);
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };
  const getLeadCreationStats = async (page, size = perPage) => {
    setLoading(true);
    await axios
      .get(
        leadCreationUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${page}&pageSize=${size}&agentName=${searchTerm}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        // console.log(data);
        setDatasets(data.agentStats);
        setTotalPages(data.totalPages);
        setTotalRows(data.totalAgentsCount);
        setLoading(false);
      })
      .catch((err) => {
        // console.log(err);
        if (err.response.status === 401) {
          alert("Session expired. Please login again");

          setIsLoggedIn(false);
          setToken("");
          window.location.href = "/";
        }
      });
  };

  useEffect(() => {
    getLeadCreationStats(1, perPage);
  }, []);

  const dateButtonSelected = (button) => {
    if (button === "dateRange" && selectedButton == "dateRange") {
      setSelectedButton("");
    } else {
      setSelectedButton(button);
      var start = "";
      var end = "";
      if (button === "wtd") {
        // get start of Week
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("week").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
      }

      if (button === "mtd") {
        // get start of Month
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("month").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
      }

      if (button === "ytd") {
        start = moment().startOf("year").format("YYYY-MM-DD");
        end = moment().format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
      }

      if (button === "lastYear") {
        start = moment()
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        end = moment().subtract(1, "year").endOf("year").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
      }
    }
  };

  useEffect(() => {
    getLeadCreationStats(1, perPage);
  }, [startDate, endDate]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDateRangeSelect = (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
      // getIndividualLeadEfficiency();
    }
  };

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.firstName + " " + row.lastName,
      sortable: true,
    },
    {
      name: "All Leads",
      selector: (row) => row.allLeads,
      sortable: true,
    },
    {
      name: "Hot Leads",
      selector: (row) =>
        ((row.hotLeads / row.allLeads) * 100).toFixed(0) + " %",
      sortable: true,
    },
    {
      name: "Warm Leads",
      selector: (row) =>
        ((row.warmLeads / row.allLeads) * 100).toFixed(0) + " %",
      sortable: true,
    },
    {
      name: "Cold Leads",
      selector: (row) =>
        ((row.coldLeads / row.allLeads) * 100).toFixed(0) + " %",
      sortable: true,
    },
  ];
  const handlePageChange = (page) => {
    console.log("handle page change");
    if (page !== currentPage) {
      getLeadCreationStats(page, perPage);
      setCurrentPage(page);
    }
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    console.log("handle rows change");
    if (newPerPage !== perPage) {
      getLeadCreationStats(page, newPerPage);
      setPerPage(newPerPage);
    }
  };
  function formatDate(inputDate) {
    const parts = inputDate.split("-");
    const year = parts[0];
    const month = parts[1].length === 1 ? `0${parts[1]}` : parts[1];
    const day = parts[2].length === 1 ? `0${parts[2]}` : parts[2];
    return `${year}-${month}-${day}`;
  }

  const handleSearch = () => {
    console.log(startDate);
    console.log(endDate);
    // compare the dates and make sure that the start date is not greater than the end date
    if (startDate > endDate) {
      alert("Start Date cannot be greater than End Date");
      return;
    }
    setLoading(true);
    getLeadCreationStats(currentPage, perPage);
  };

  const monthToDate = () => {
    setCurrentFilter("mtd");
    // get the current month and year
    const date = new Date();
    const currentMonth = date.getMonth() + 1;
    const currentYear = date.getFullYear();
    const currentDay = date.getDate();

    // format the date to yyyy-MM-dd
    const formattedDate = formatDate(
      `${currentYear}-${currentMonth}-${currentDay}`
    );
    setStartDate(formattedDate);

    // get the last day of the month
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const formattedEndDate = formatDate(
      `${currentYear}-${currentMonth}-${lastDay.getDate()}`
    );
    setEndDate(formattedEndDate);
    // setEndDate(`${currentYear}-${currentMonth}-${lastDay.getDate()}`);
    setLoading(true);
    getLeadCreationStats(currentPage, perPage);
  };

  const yearToDate = () => {
    setCurrentFilter("ytd");
    const currentDate = moment().format("YYYY-MM-DD");

    // get the first day of the current year
    const firstDay = moment().startOf("year").format("YYYY-MM-DD");

    setStartDate(firstDay);
    setEndDate(currentDate);

    setLoading(true);
    getLeadCreationStats(currentPage, perPage);
  };

  const weekToDate = () => {
    setCurrentFilter("wtd");
    // get the start day of the current week
    const startOfTheWeek = moment().startOf("week").format("YYYY-MM-DD");
    const currentDay = moment().format("YYYY-MM-DD");

    setStartDate(startOfTheWeek);
    setEndDate(currentDay);

    setLoading(true);
    getLeadCreationStats(currentPage, perPage);
  };

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <p className="py-3 uppercase">Lead Generation Stats</p>
      <hr />
      <div className="flex justify-between mt-3 items-center">
        <div>
          <p className="text-sm text-gray-500">
            Showing data from {startDate} to {endDate}
          </p>
        </div>
        {/* <div className="flex space-x-3 items-center">
          <div className="flex space-x-2 items-center">
            <label htmlFor="From">From</label>
            <input
              className="focus:outline-none border rounded-md px-1 py-1 text-sm"
              type="date"
              id="From"
              name="From"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
              }}
            />
          </div>
          <div className="flex space-x-2 items-center">
            <label htmlFor="To">To </label>
            <input
              className="focus:outline-none border rounded-md px-1 py-1 text-sm"
              type="date"
              id="To"
              name="To"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
              }}
            />
          </div>
          <div
            className="bg-slate-200 p-2 rounded-full cursor-pointer"
            onClick={handleSearch}
          >
            <IoIosSearch />
          </div>
        </div> */}
        <div className="flex space-x-3 items-center">
          <Input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={handleChange}
          />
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
                  selectedButton == "mtd" ? "bg-blue-500" : "bg-black"
                }`}
                onClick={() => dateButtonSelected("mtd")}
              >
                MTD
              </Button>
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

          {/* <button
            type="button"
            className={`border border-blue-600 ${
              currentFilter === "mtd" ? "bg-green-500 text-white" : ""
            } text-black rounded-md px-3 cursor-pointer`}
            onClick={monthToDate}
          >
            MTD
          </button>
          <button
            type="button"
            className={`border border-blue-600 ${
              currentFilter === "wtd" ? "bg-green-500 text-white" : ""
            } text-black rounded-md px-3 cursor-pointer`}
            onClick={weekToDate}
          >
            WTD
          </button>
          <button
            type="button"
            className={`border border-orange-600 ${
              currentFilter === "ytd" ? "bg-green-500 text-white" : ""
            } text-black rounded-md px-3 cursor-pointer`}
            onClick={yearToDate}
          >
            YTD
          </button> */}
        </div>
      </div>
      <div className="grid justify-items-end p-2">
        {/* <input
          type="text"
          className="focus:outline-none border border-purple-500 p-2 rounded-md w-52"
          placeholder="Search (min characters 3)"
          disabled={loading}
          onChange={() => handleChange(event)}
        /> */}
      </div>
      {loading ? (
        <LoadingComponent />
      ) : (
        <DataTable
          columns={columns}
          data={dataSets}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationPerPage={perPage}
          onChangeRowsPerPage={handlePerRowsChange}
          onChangePage={handlePageChange}
          fixedHeader
          className="h-full"
        />
      )}
    </div>
  );
};

export default LeadCreationStats;
