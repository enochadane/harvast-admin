import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import { useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import { IoIosSearch } from "react-icons/io";
import moment from "moment";

const CollectiveConversionRate = () => {
  const [perPage, setPerPage] = useState(20);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(loggedInState);
  const [loading, setLoading] = useState(true);
  const [env, setEnv] = useRecoilState(environment);
  const [token, setToken] = useRecoilState(jwtToken);

  const [startDate, setStartDate] = useState(moment().format("YYYY-MM-DD"));
  const [endDate, setEndDate] = useState(
    moment().startOf("week").format("YYYY-MM-DD")
  );
  const [totalRows, setTotalRows] = useState(0);
  const [dataSets, setDatasets] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const collectiveConversionRateUrl =
    env === "dev"
      ? "https://app.dev-api.qanvass.net/dev/performanceMetrics/collectiveConversionRate"
      : "https://app.prod-api.qanvass.net/prod/performanceMetrics/collectiveConversionRate";

  const getCollectiveConversionRateData = async (page, size = perPage) => {
    await axios
      .get(
        collectiveConversionRateUrl +
          `?startDate=${startDate}&endDate=${endDate}&page=${page}&pageSize=${size}`,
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
        setTotalRows(data.totalAgentsCount);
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
    getCollectiveConversionRateData(1, 20);
  }, []);

  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.title,
    },
    {
      name: "All Leads",
      selector: (row) => row.year,
    },
    {
      name: "Hot Leads",
      selector: (row) => row.year,
    },
    {
      name: "Cold Leads",
      selector: (row) => row.year,
    },
    {
      name: "Warm Leads",
      selector: (row) => row.year,
    },
  ];

  const data = [
    {},
    // {
    //   id: 1,
    //   title: "Felix Kjellberg",
    //   year: "0",
    // },
    // {
    //   id: 2,
    //   title: "Ahmed Mohamed",
    //   year: "0",
    // },
  ];

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <p className="py-3 uppercase">
        Collective Conversion Stats of top 100 Realtors
      </p>
      <hr />
      <div className="flex justify-between mt-3">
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
            className="border border-blue-600  rounded-md px-3 cursor-pointer"
          >
            MTD
          </button>
          <button
            type="button"
            className="border border-green-600 rounded-md px-3"
          >
            WTD
          </button>
          <button
            type="button"
            className="border border-orange-600 rounded-md px-3"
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
      <DataTable columns={columns} data={data} pagination className="h-full" />
    </div>
  );
};

export default CollectiveConversionRate;
