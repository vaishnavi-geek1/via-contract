// import React, { useMemo } from "react";

// export default (props: any) => {
//   const data = useMemo(
//     () => props.api.getDisplayedRowAtIndex(props.rowIndex).data,
//     []
//   );
//   return (
//     <div className="custom-tooltip">
//       {data?.errors?.map((error: any, i: number) => {
//         return <span key={i}>{error}</span>;
//       })}
//     </div>
//   );
// };


import React, { useEffect, useState } from "react";

const CustomTooltip = ({ propsPromise }: { propsPromise: Promise<any> }) => {
  const [props, setProps] = useState<any | null>(null);

  useEffect(() => {
    // Resolve the promise and set the props
    propsPromise.then((resolvedProps) => {
      setProps(resolvedProps);
    });
  }, [propsPromise]);

  if (!props) {
    // Render a loading state until props are resolved
    return <div className="custom-tooltip">Loading...</div>;
  }

  const data = props.api.getDisplayedRowAtIndex(props.rowIndex).data;

  return (
    <div className="custom-tooltip">
      {data?.errors?.map((error: any, i: number) => (
        <span key={i}>{error}</span>
      ))}
    </div>
  );
};

export default CustomTooltip;
