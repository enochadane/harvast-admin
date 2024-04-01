import { environment, jwtToken, loggedInState } from "@/recoil_state";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import { IoIosSearch } from "react-icons/io";
import moment from "moment";

const LeadCreationStats = () => {
  const [perPage, setPerPage] = useState(20);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [token, setToken] = useRecoilState(jwtToken);

  const [startDate, setStartDate] = useState(
    moment().startOf("week").format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));
  const [totalRows, setTotalRows] = useState(0);
  const [dataSets, setDatasets] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilter, setCurrentFilter] = useState(null);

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

  const getLeadCreationStats = async (page, size = perPage) => {
    await axios
      .get(
        leadCreationUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${page}&pageSize=${size}`,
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
    getLeadCreationStats(1, 20);
  }, []);

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.agentName,
    },
    {
      name: "All Leads",
      selector: (row) => row.allLeads,
    },
    {
      name: "Hot Leads",
      selector: (row) => row.hotLeads,
    },
    {
      name: "Warm Leads",
      selector: (row) => row.warmLeads,
    },
    {
      name: "Cold Leads",
      selector: (row) => row.coldLeads,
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
      <p className="py-3 uppercase">Lead Creation Stats</p>
      <hr />
      <div className="flex justify-between mt-3 items-center">
        <div className="flex space-x-3 items-center">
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
        </div>
        <div className="flex space-x-3 items-center">
          <button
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
          </button>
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
