/* eslint-disable react-hooks/exhaustive-deps */
import React, { use, useEffect, useState } from "react";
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
import { addDays, format, set } from "date-fns";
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
  const [perPage, setPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedButton, setSelectedButton] = useState("allTime");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [sortField, setSortField] = useState("allLeads");
  const [totalPages, setTotalPages] = useState(0);

  const [shouldHandleSort, setShouldHandleSort] = useState(false);
  const [shouldHandlePerPageChange, setShouldHandlePerPageChange] =
    useState(false);
  const [shouldHandlePageChange, setShouldHandlePageChange] = useState(false);

  const getIndividualLeadEfficiency = async (
    page,
    size = perPage,
    sortField = "allLeads",
    sortOrder = "DESC"
  ) => {
    setLoading(true);

    await axios
      .get(
        individualLeadConversionUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${page}&pageSize=${size}&agentName=${searchTerm}&sortField=${sortField}&sortOrder=${sortOrder}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        console.log(data);
        setDataSet(data.individualLeadEfficiencyData);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      // Call your search function here with the searchTerm
      console.log("Search term:", searchTerm);
      if (searchTerm.length > 2) {
        await getIndividualLeadEfficiency(currentPage, perPage);
      }
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDateRangeSelect = async (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
      await getIndividualLeadEfficiency(currentPage, perPage);
    }
  };

  const dateButtonSelected = async (button) => {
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
        await getIndividualLeadEfficiency(currentPage, perPage);
        return;
      }

      if (button === "wtd") {
        // get start of Week
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("week").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage);
        return;
      }

      if (button === "mtd") {
        // get start of Month
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("month").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage);
        return;
      }

      if (button === "ytd") {
        start = moment().startOf("year").format("YYYY-MM-DD");
        end = moment().format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage);
        return;
      }

      if (button === "lastYear") {
        start = moment()
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        end = moment().subtract(1, "year").endOf("year").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage);
        return;
      }
    }
  };

  const handleSort = (column, sortDirection) => {
    if (shouldHandleSort) {
      console.log(column, sortDirection);
    }
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    if (shouldHandlePerPageChange) {
      console.log("per page is", newPerPage);
      console.log(newPerPage, page);

      setPerPage(newPerPage);
    }
  };
  const handlePageChange = (page) => {
    console.log("parsed page is", page);
    console.log("current page is", page);
    if (page !== currentPage) {
      console.log("page is", page);
      setCurrentPage(page);
      getIndividualLeadEfficiency(page, perPage);
    }
  };

  useEffect(() => {
    console.log("useEffect");
    async function fetchData() {
      const response = await getIndividualLeadEfficiency(currentPage, perPage);
    }
    fetchData();
  }, []);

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
      <div>
        {loading ? (
          <LoadingComponent />
        ) : (
          <DataTable
            // columns={columns}
            columns={columns.map((column) => ({
              ...column,
              sortable: true,
            }))}
            data={dataSet}
            sortServer={true}
            pagination
            // onSort={handleSort}
            paginationServer
            paginationTotalRows={totalPages}
            paginationPerPage={perPage}
            paginationRowsPerPageOptions={[25, 50, 100, 200]}
            // onChangeRowsPerPage={handlePerRowsChange}
            // onChangePage={handlePageChange}
            onSort={(column, sortDirection) => {
              setShouldHandleSort(true);
              handleSort(column, sortDirection);
              setShouldHandleSort(false);
            }}
            onChangeRowsPerPage={(newPerPage, page) => {
              handlePerRowsChange(newPerPage, page);
            }}
            onChangePage={(page) => {
              handlePageChange(page);
            }}
            fixedHeader
            className="h-full"
          />
        )}
      </div>
    </div>
  );
};

export default IndividualLeadEfficiency;
