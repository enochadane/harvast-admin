import React, { use, useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import { useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import { IoIosSearch } from "react-icons/io";
import { FaFilter } from "react-icons/fa";
import { IoFilterCircleSharp } from "react-icons/io5";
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
import { format } from "date-fns";
const DoorKnockingFrequency = () => {
  const [perPage, setPerPage] = useState(25);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [token, setToken] = useRecoilState(jwtToken);

  const [startDate, setStartDate] = useState(
    moment().startOf("week").format("YYYY-MM-DD")
  );
  const [date, setDate] = useState({
    from: moment().subtract(1, "months").startOf("month").format("YYYY-MM-DD"),
    to: moment().format("YYYY-MM-DD"),
  });
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));
  const [totalRows, setTotalRows] = useState(0);
  const [dataSets, setDatasets] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilter, setCurrentFilter] = useState("week");
  const [searchTerm, setSearchTerm] = useState("");

  const doorKnockingFrequencyUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/doorKnockingFrequency"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/doorKnockingFrequency";

  const getDoorKnockingStats = async (page, size = perPage) => {
    setLoading(true);
    await axios
      .get(
        doorKnockingFrequencyUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${page}&pageSize=${size}&period=${currentFilter}&agentName=${searchTerm}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        console.log(data);
        setDatasets(data.doorsKnocked);
        setTotalPages(data.totalPages);
        setTotalRows(data.totalAgents);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        if (err.response.status === 401) {
          alert("Session expired. Please login again");

          setIsLoggedIn(false);
          setToken("");
          window.location.href = "/";
        }
      });
  };

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.firstName + " " + row.lastName,
      sortable: true,
    },
    {
      name: "Doors Knocked",
      selector: (row) => row.doorsKnocked, //(( / row.totalLeads[0].totalLeads) * 100).toFixed(0) + "%",
      sortable: true,
    },

    {
      name: "Total Leads",
      selector: (row) =>
        row.totalLeads[0].totalLeads ? row.totalLeads[0].totalLeads : 0,
      sortable: true,
    },
  ];

  useEffect(() => {
    getDoorKnockingStats(1, 20);
  }, []);

  const handlePageChange = (page) => {
    console.log(page);
    console.log("handle page change");
    if (page !== currentPage) {
      getDoorKnockingStats(page, perPage);
      setCurrentPage(page);
    }
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    console.log("handle rows change");
    if (newPerPage !== perPage) {
      // getLeadCreationStats(page, newPerPage);
      getDoorKnockingStats(page, newPerPage);
      setPerPage(newPerPage);
    }
  };

  const handleDateFilter = () => {
    if (startDate > endDate) {
      alert("Start date cannot be greater than end date");
      return;
    }

    setLoading(true);
    getDoorKnockingStats(currentPage, perPage);
  };

  const handleDateRangeSelect = (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
    }
  };

  useEffect(() => {
    console.log("start date", startDate);
    console.log("end date", endDate);
    handleDateFilter();
  }, [startDate, endDate]);

  const perWeekFilter = () => {
    setCurrentFilter("week");
    setLoading(true);
    getDoorKnockingStats(currentPage, perPage);
  };

  const perMonthFilter = () => {
    setCurrentFilter("month");
    setLoading(true);
    getDoorKnockingStats(currentPage, perPage);
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      getDoorKnockingStats(1, perPage);
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <p className="py-3 uppercase">Door Knocking Frequency</p>
      <hr />
      <div className="flex justify-between mt-3">
        {/* <div className="flex space-x-3">
          <div className="flex space-x-2 items-center">
            <label htmlFor="From">From</label>
            <input
              className="focus:outline-none border rounded-md px-1"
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
              className="focus:outline-none border rounded-md px-1"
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
            className="bg-slate-200 flex items-center p-2 rounded-full cursor-pointer "
            onClick={handleDateFilter}
          >
            <IoFilterCircleSharp className="text-2xl" />
          </div>
        </div> */}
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
        <div className="flex space-x-3 items-center">
          <Input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={handleChange}
          />
          <Button
            className={`${
              currentFilter == "week" ? "bg-blue-500" : "bg-black"
            }`}
            onClick={perWeekFilter}
          >
            Per Week
          </Button>
          <Button
            className={`${
              currentFilter == "month" ? "bg-blue-500" : "bg-black"
            }`}
            onClick={perMonthFilter}
          >
            Per Month
          </Button>
          {/* <button
            type="button"
            className={`border border-blue-600 ${
              currentFilter === "week" ? "bg-green-500 text-white" : ""
            } text-black rounded-md px-3 cursor-pointer`}
            onClick={perWeekFilter}
          >
            Per Week
          </button> */}
          {/* <button
            type="button"
            className={`border border-blue-600 ${
              currentFilter === "month" ? "bg-green-500 text-white" : ""
            } text-black rounded-md px-3 cursor-pointer`}
            onClick={perMonthFilter}
          >
            Per Month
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
      {/* <DataTable columns={columns} data={data} pagination className="h-full" /> */}
      {loading ? (
        <LoadingComponent />
      ) : (
        <DataTable
          columns={columns}
          data={dataSets}
          pagination
          paginationServer
          paginationRowsPerPageOptions={[25, 50, 100, 200]}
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

export default DoorKnockingFrequency;
