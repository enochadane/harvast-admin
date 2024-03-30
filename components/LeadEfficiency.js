import React from "react";
import CollectiveLeadEfficiency from "./LeadEfficiency/Collective";
import IndividualLeadEfficiency from "./LeadEfficiency/Individual";

const LeadEfficiency = () => {
  return (
    <div>
      {/* <div className="flex flex-col space-y-2">
        <small>
          It is a measure of how well a company converts leads into paying
          customers. It is calculated by dividing the number of leads converted
          into customers by the total number of leads generated.
        </small>
        <small>
          <code>Lead Efficiency = (Leads Converted / Total Leads) * 100</code>
        </small>
      </div> */}
      {/* <hr /> */}

      <CollectiveLeadEfficiency />
      <hr />
      <IndividualLeadEfficiency />
    </div>
  );
};

export default LeadEfficiency;
