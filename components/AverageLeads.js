import React, { useEffect, useState } from "react";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import LoadingComponent from "./LoadingComponent";
import { Button } from "./ui/button";
import DataTable from "react-data-table-component";
import moment from "moment";
import { format } from "date-fns";
import { useRecoilState } from "recoil";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import axios from "axios";

const AverageLeads = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSets, setDatasets] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(25);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedButton, setSelectedButton] = useState("");
  const [token, setToken] = useRecoilState(jwtToken);
  const [env] = useRecoilState(environment);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);

  const [textAverage, setTextAverage] = useState("Average Leads in Date Range");

  const [noOfDays, setNoOfDays] = useState(1);

  const [startDate, setStartDate] = useState(
    moment().startOf("week").format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));

  const [date, setDate] = useState({
    from: moment().startOf("week").format("YYYY-MM-DD"),
    to: moment().format("YYYY-MM-DD"),
  });

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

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
        if (err.response && err.response.status === 401) {
          alert("Session expired. Please login again");

          setIsLoggedIn(false);
          setToken("");
          window.location.href = "/";
        }
        setLoading(false);
      });
  };
  useEffect(() => {
    getAverageLeadsStats(1, 25, startDate, endDate);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      getAverageLeadsStats(1, perPage, startDate, endDate);
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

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

  //   const handlePerRowsChange = async (newPerPage) => {
  //     console.log("handle rows change");
  //     console.log("new per page " + newPerPage);

  //     if (newPerPage !== perPage) {
  //       setLoading(true);
  //       getAverageLeadsStats(currentPage, newPerPage, startDate, endDate);
  //       setPerPage(newPerPage);
  //     }
  //   };

  //   const handlePageChange = (page) => {
  //     console.log("handle page change " + page + " " + currentPage);
  //     if (page !== currentPage) {
  //       setLoading(true);
  //       getAverageLeadsStats(page, perPage, startDate, endDate);
  //       setCurrentPage(page);
  //     }
  //   };

  const handlePerRowsChange = async (newPerPage, page) => {
    console.log("handle rows change");
    console.log("new per page " + newPerPage);

    if (newPerPage !== perPage) {
      setLoading(true);
      //   getAverageLeadsStats(page, newPerPage, startDate, endDate);
      setPerPage(newPerPage);
    }
  };

  const handlePageChange = (page) => {
    console.log("handle page change " + page + " " + currentPage);
    if (page !== currentPage) {
      setLoading(true);
      //   getAverageLeadsStats(page, perPage, startDate, endDate);
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    getAverageLeadsStats(currentPage, perPage, startDate, endDate);
  }, [currentPage, perPage]);

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.firstName + " " + row.lastName,
      sortable: true,
    },
    {
      name: textAverage + " (" + noOfDays + " days)",
      selector: (row) =>
        row.leadsCount ? (row.leadsCount / noOfDays).toFixed(2) : 0,
      sortable: true,
    },
  ];

  const dateButtonSelected = async (button) => {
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
        await getAverageLeadsStats(1, perPage, start, end);
      }

      if (button === "mtd") {
        // get start of Month
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("month").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);

        await getAverageLeadsStats(1, perPage, start, end);
      }

      if (button === "ytd") {
        start = moment().startOf("year").format("YYYY-MM-DD");
        end = moment().format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);

        await getAverageLeadsStats(1, perPage, start, end);
      }

      if (button === "lastYear") {
        start = moment()
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        end = moment().subtract(1, "year").endOf("year").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);

        await getAverageLeadsStats(1, perPage, start, end);
      }
    }
  };

  useEffect(() => {
    if (selectedButton === "mtd") {
      setTextAverage("Average Leads in Month to Date");
    } else if (selectedButton === "wtd") {
      setTextAverage("Average Leads in Week to Date");
    } else if (selectedButton === "ytd") {
      setTextAverage("Average Leads in Year to Date");
    } else if (selectedButton === "lastYear") {
      setTextAverage("Average Leads in Last Year");
    }
    setNoOfDays(moment(endDate).diff(startDate, "days") + 1); // +1 to include the end date
  }, [selectedButton, startDate, endDate]);

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <p className="py-3 uppercase flex items-center space-x-3">
        <span> Average Leads </span>
        <small className="text-sm">
          ({startDate} to {endDate})
        </small>{" "}
      </p>
      <hr />

      <div className="flex justify-between p-2">
        <div>
          <Input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={handleChange}
          />
        </div>
        <div className="flex">
          <div className="flex space-x-2">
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
          </div>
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
          paginationRowsPerPageOptions={[25, 50, 100, 200]}
          paginationPerPage={perPage}
          onChangeRowsPerPage={(newPerPage) =>
            handlePerRowsChange(newPerPage, currentPage)
          }
          onChangePage={handlePageChange}
          fixedHeader
          className="h-full"
        />
      )}
    </div>
  );
};

export default AverageLeads;
