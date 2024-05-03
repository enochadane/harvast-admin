import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import moment from "moment";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { format } from "date-fns";

const AverageLeads = () => {
  const [perPage, setPerPage] = useState(20);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [token, setToken] = useRecoilState(jwtToken);

  const [startDate, setStartDate] = useState(
    moment().startOf("week").format("YYYY-MM-DD")
  );
  const [date, setDate] = useState({
    from: moment().startOf("week").format("YYYY-MM-DD"),
    to: moment().format("YYYY-MM-DD"),
  });
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));
  const [totalRows, setTotalRows] = useState(0);
  const [dataSets, setDatasets] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const averageLeadsUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/averageLeads"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/averageLeads";

  const getAverageLeadsStats = async (
    page,
    size = perPage,
    start = startDate,
    end = endDate
  ) => {
    setLoading(true);
    await axios
      .get(
        averageLeadsUrl +
          `?startDate=${start}&endDate=${end}&page=${page}&pageSize=${size}&agentName=${searchTerm}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        console.log(data);
        setDatasets(data.agentStats);
        setTotalPages(data.totalPages);
        setTotalRows(data.allAgentsNumber);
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
  useEffect(() => {
    getAverageLeadsStats(1, 20, startDate, endDate);
  }, []);

  const handlePageChange = (page) => {
    console.log("handle page change");
    if (page !== currentPage) {
      setLoading(true);
      getAverageLeadsStats(page, perPage, startDate, endDate);
      setCurrentPage(page);
    }
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    console.log("handle rows change");
    if (newPerPage !== perPage) {
      setLoading(true);
      getAverageLeadsStats(page, newPerPage, startDate, endDate);
      setPerPage(newPerPage);
    }
  };

  const handleDateRangeSelect = (selectedDates) => {
    console.log(selectedDates);
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      console.log(startDate, endDate);
      setDate(selectedDates);

      getAverageLeadsStats(1, perPage, startDate, endDate);
    }
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      getAverageLeadsStats(1, perPage);
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);
  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.agentName,
      sortable: true,
    },
    {
      name: "Week To Date",
      selector: (row) => (row.averageLeadsPerWeek ? row.leadsPerWeek : 0),
      sortable: true,
    },
    {
      name: "Month To Date",
      selector: (row) => (row.averageLeadsPerMonth ? row.leadsPerMonth : 0),
      sortable: true,
    },
    {
      name: "Year To Date",
      selector: (row) => (row.averageLeadsPerYear ? row.leadsPerYear : 0.0),
      sortable: true,
    },
  ];

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <p className="py-3 uppercase">Average Leads Since Account Creation</p>
      <hr />
      {/* <div className="flex justify-between mt-3">
        <div className="flex space-x-3">
          <div className="flex space-x-2 items-center">
            <label htmlFor="From">From</label>
            <input
              className="focus:outline-none border rounded-md px-1"
              type="date"
              id="From"
              name="From"
            />
          </div>
          <div className="flex space-x-2 items-center">
            <label htmlFor="To">To </label>
            <input
              className="focus:outline-none border rounded-md px-1"
              type="date"
              id="To"
              name="To"
            />
          </div>
        </div>
        <div className="flex space-x-3 items-center">
          <button
            type="button"
            className="border border-blue-600 text-black rounded-md px-3 cursor-pointer"
          >
            Per Week
          </button>
          <button
            type="button"
            className="border border-green-600 text-black rounded-md px-3"
          >
            Per Month
          </button>
          <button
            type="button"
            className="border border-red-600 text-black rounded-md px-3"
          >
            Per Year
          </button>
        </div>
      </div> */}
      <div className="flex justify-between p-2">
        <div>
          <Input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={handleChange}
          />
        </div>
        <div>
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
        </div>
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

export default AverageLeads;
