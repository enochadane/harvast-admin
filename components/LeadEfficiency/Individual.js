import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import LoadingComponent from "../LoadingComponent";
import DataTable from "react-data-table-component";
import moment from "moment";
import { addDays, format } from "date-fns";
import axios from "axios";
import { environment, jwtToken } from "@/recoil_state";
import { useRecoilState } from "recoil";

const Individual = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedButton, setSelectedButton] = useState("allTime");
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [token, setToken] = useRecoilState(jwtToken);
  const [dataSet, setDataSet] = useState([]);
  const [totalPages, setTotalPages] = useState(0);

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

  const handleDateRangeSelect = async (selectedDates) => {
    if (selectedDates && selectedDates.from && selectedDates.to) {
      setStartDate(moment(selectedDates.from).format("YYYY-MM-DD"));
      setEndDate(moment(selectedDates.to).format("YYYY-MM-DD"));
      setDate(selectedDates);
      // getIndividualLeadEfficiency();
      await getIndividualLeadEfficiency(
        currentPage,
        perPage,
        startDate,
        endDate
      );
    }
  };

  const individualLeadConversionUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/individualLeadEfficiency"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/individualLeadEfficiency";

  const getIndividualLeadEfficiency = async (
    page,
    size = perPage,
    start,
    end,
    sortField = "allLeads",
    sortOrder = "DESC"
  ) => {
    setLoading(true);

    await axios
      .get(
        individualLeadConversionUrl +
          `?startDate=${start}&endDate=${end}&page=${page}&pageSize=${size}&agentName=${searchTerm}&sortField=${sortField}&sortOrder=${sortOrder}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(({ data }) => {
        setDataSet(data.individualLeadEfficiencyData);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      // Call your search function here with the searchTerm

      if (searchTerm.length > 2 || searchTerm.length === 0) {
        await getIndividualLeadEfficiency(
          currentPage,
          perPage,
          startDate,
          endDate
        );
      }
    }, 500); // Adjust the delay as needed (e.g., 300 milliseconds)

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  useEffect(() => {
    async function fetchData() {
      await getIndividualLeadEfficiency(
        currentPage,
        perPage,
        startDate,
        endDate
      );
    }
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      selector: (row) =>
        ((row.hot_leads / row.all_leads) * 100).toFixed(1) + "%",
    },
    {
      name: "Warm ",
      selector: (row) =>
        ((row.warm_leads / row.all_leads) * 100).toFixed(1) + "%",
    },
    {
      name: "Cold ",
      selector: (row) =>
        ((row.cold_leads / row.all_leads) * 100).toFixed(1) + "%",
    },
    {
      name: "Total ",
      selector: (row) => row.hot_leads + row.warm_leads + row.cold_leads,
    },
  ];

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
        await getIndividualLeadEfficiency(currentPage, perPage, start, end);
        return;
      }

      if (button === "wtd") {
        // get start of Week
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("week").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage, start, end);
        return;
      }

      if (button === "mtd") {
        // get start of Month
        end = moment().format("YYYY-MM-DD");
        start = moment().startOf("month").format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage, start, end);
        return;
      }

      if (button === "ytd") {
        start = moment().startOf("year").format("YYYY-MM-DD");
        end = moment().format("YYYY-MM-DD");
        setStartDate(start);
        setEndDate(end);
        await getIndividualLeadEfficiency(currentPage, perPage, start, end);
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
        await getIndividualLeadEfficiency(currentPage, perPage, start, end);
        return;
      }
    }
  };

  const handleSort = (column, sortDirection) => {
    console.log("handle sort clicked");
    // console.log(column, sortDirection);
  };

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      getIndividualLeadEfficiency(page, perPage);
    }
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    setPerPage(newPerPage);
  };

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
            // sortServer={true}
            pagination
            // onSort={handleSort}
            // paginationServer
            // paginationTotalRows={totalPages}
            paginationPerPage={perPage}
            paginationRowsPerPageOptions={[25, 50, 100, 200]}
            // onChangeRowsPerPage={handlePerRowsChange}
            // onChangePage={handlePageChange}
            onSort={(column, sortDirection) => {
              handleSort(column, sortDirection);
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

export default Individual;
