import React, { useMemo } from 'react';

export default (props) => {
  const data = useMemo(
    () => props.api.getDisplayedRowAtIndex(props.rowIndex).data,
    []
  );

  let getError = localStorage.getItem("bulkError");
  console.log(getError,'getError')

  return (
    <div
      className="custom-tooltip"
    >
      <p>
        {/* <span>{data.orgName}</span> */}
        <span>{getError}</span>
      </p>
    </div>
  );
};