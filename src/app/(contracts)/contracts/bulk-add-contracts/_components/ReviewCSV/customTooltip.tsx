import React, { useMemo } from "react";

export default (props: any) => {
  const data = useMemo(
    () => props.api.getDisplayedRowAtIndex(props.rowIndex).data,
    []
  );
  return (
    <div className="custom-tooltip">
      {data?.errors?.map((error: any, i: number) => {
        return <span key={i}>{error}</span>;
      })}
    </div>
  );
};
