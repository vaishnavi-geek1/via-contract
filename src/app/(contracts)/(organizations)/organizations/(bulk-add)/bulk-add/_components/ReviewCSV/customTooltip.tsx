import React, { useMemo } from 'react';

export default (props:any) => {
    const data = useMemo(
        () => props.api.getDisplayedRowAtIndex(props.rowIndex).data,
        []
    );

    return (
        <div className="custom-tooltip">
            <p>
                <span>{data?.errors}</span>
            </p>
        </div>
    );
};
