import React from "react";
import { Button } from "../ui/button";
import DataTable from "react-data-table-component";

const IndividualLeadEfficiency = () => {
  const columns = [
    {
      name: "Realtor",
      selector: (row) => row.agentName,
    },
    {
      name: "All",
      selector: (row) => row.allLeads,
    },
    {
      name: "Hot ",
      selector: (row) => row.hotLeads,
    },
    {
      name: "Warm ",
      selector: (row) => row.warmLeads,
    },
    {
      name: "Cold ",
      selector: (row) => row.coldLeads,
    },
    {
      name: "Total ",
      selector: (row) => row.totalLeads,
    },
  ];
  const dataSets = [
    {
      agentName: "John Doe",
      allLeads: 100,
      hotLeads: 50,
      warmLeads: 30,
      coldLeads: 20,
      totalLeads: 200,
    },
    {
      agentName: "Jane Doe",
      allLeads: 150,
      hotLeads: 70,
      warmLeads: 40,
      coldLeads: 40,
      totalLeads: 300,
    },
  ];

  return (
    <div>
      <div className="py-3">
        <div className="flex justify-between">
          <h1>INDIVIDUAL LEAD EFFICIENCY</h1>
          <div className="flex space-x-3">
            <Button>All Time</Button>
            <Button>Date Range</Button>
            <Button>WTD</Button>
            <Button>MTD</Button>
            <Button>YTD</Button>
          </div>
        </div>
      </div>
      <div>
        <DataTable
          columns={columns}
          data={dataSets}
          pagination
          //   paginationServer
          //   paginationTotalRows={totalRows}
          //   paginationPerPage={perPage}
          //   onChangeRowsPerPage={handlePerRowsChange}
          //   onChangePage={handlePageChange}
          fixedHeader
          className="h-full"
        />
      </div>
    </div>
  );
};

export default IndividualLeadEfficiency;
