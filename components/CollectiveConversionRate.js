import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { environment, jwtToken, loggedInState } from "@/recoil_state";
import { selector, useRecoilState } from "recoil";
import axios from "axios";
import LoadingComponent from "./LoadingComponent";
import { IoIosSearch } from "react-icons/io";
import moment from "moment";
import { Input } from "./ui/input";

const CollectiveConversionRate = () => {
  const [perPage, setPerPage] = useState(25);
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
  const [allData, setAllData] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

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
        setDatasets(data.conversionRate);
        setAllData(data.conversionRate);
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
      selector: (row) => row.firstName + " " + row.lastName,
      sortable: true,
    },

    // {
    //   name: "Warm",
    //   selector: (row) =>
    //     (row.conversionRate[0].WarmLeads /
    //       (row.conversionRate[0].HotLeads +
    //         row.conversionRate[0].WarmLeads +
    //         row.conversionRate[0].ColdLeads)) *
    //     100,
    // },
    {
      name: "Hot",
      selector: (row) => {
        if (!row.conversionRate || row.conversionRate.length === 0) {
          return 0; // Handle undefined or empty conversionRate array
        }
        const warmLeads = parseInt(row.conversionRate[0].WarmLeads);
        const hotLeads = parseInt(row.conversionRate[0].HotLeads);
        const coldLeads = parseInt(row.conversionRate[0].ColdLeads);
        const totalLeads = warmLeads + hotLeads + coldLeads;

        if (totalLeads === 0) {
          return 0; // Handle division by zero
        }

        return ((hotLeads / totalLeads) * 100).toFixed(0) + " %"; // Calculate and round to 2 decimal places
      },
      sortable: true,
    },
    {
      name: "Warm",
      selector: (row) => {
        if (!row.conversionRate || row.conversionRate.length === 0) {
          return 0; // Handle undefined or empty conversionRate array
        }
        const warmLeads = parseInt(row.conversionRate[0].WarmLeads);
        const hotLeads = parseInt(row.conversionRate[0].HotLeads);
        const coldLeads = parseInt(row.conversionRate[0].ColdLeads);
        const totalLeads = warmLeads + hotLeads + coldLeads;

        if (totalLeads === 0) {
          return 0; // Handle division by zero
        }

        return ((warmLeads / totalLeads) * 100).toFixed(0) + " %"; // Calculate and round to 2 decimal places
      },
      sortable: true,
    },
    {
      name: "Cold",
      selector: (row) => {
        if (!row.conversionRate || row.conversionRate.length === 0) {
          return 0; // Handle undefined or empty conversionRate array
        }
        const warmLeads = parseInt(row.conversionRate[0].WarmLeads);
        const hotLeads = parseInt(row.conversionRate[0].HotLeads);
        const coldLeads = parseInt(row.conversionRate[0].ColdLeads);
        const totalLeads = warmLeads + hotLeads + coldLeads;

        if (totalLeads === 0) {
          return 0; // Handle division by zero
        }

        return ((coldLeads / totalLeads) * 100).toFixed(0) + " %"; // Calculate and round to 2 decimal places
      },
      sortable: true,
    },
    {
      name: "All",
      selector: (row) => {
        if (!row.conversionRate || row.conversionRate.length === 0) {
          return 0; // Handle undefined or empty conversionRate array
        }
        const warmLeads = parseInt(row.conversionRate[0].WarmLeads);
        const hotLeads = parseInt(row.conversionRate[0].HotLeads);
        const coldLeads = parseInt(row.conversionRate[0].ColdLeads);
        const totalLeads = warmLeads + hotLeads + coldLeads;

        return totalLeads;
      },
      sortable: true,
    },
  ];

  // {
  //   name: "Hot",
  //   selector: (row) => JSON.stringify(row.conversionRate[0]["HotLeads"]),
  // },

  const handleChange = (e) => {
    setSearchTerm(e.target.value);

    if (e.target.value.length >= 3) {
      // search through the data
      const results = dataSets.filter((data) => {
        return (
          data.firstName.toLowerCase().includes(e.target.value.toLowerCase()) ||
          data.lastName.toLowerCase().includes(e.target.value.toLowerCase())
        );
      });
      setDatasets(results);
    } else {
      setDatasets(allData);
    }
  };

  return (
    <div className="flex flex-col bg-white p-6 rounded-md">
      <div className="flex justify-between">
        <div>
          <p className="py-3 uppercase text-sm">
            Collective Conversion Stats of top 100 Realtors
          </p>
        </div>
        <div>
          <Input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={handleChange}
          />
        </div>
      </div>
      <hr />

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
          paginationPerPage={perPage}
          className="h-full"
        />
      )}
    </div>
  );
};

export default CollectiveConversionRate;
