import React from "react";
import DataTable from "react-data-table-component";

const AverageLeads = () => {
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
      <p className="py-3 uppercase">Average Leads</p>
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

export default AverageLeads;
