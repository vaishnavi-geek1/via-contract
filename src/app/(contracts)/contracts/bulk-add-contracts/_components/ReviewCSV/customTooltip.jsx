import React, { useMemo } from 'react';

export default (props) => {
    const data = useMemo(
        () => props.api.getDisplayedRowAtIndex(props.rowIndex).data,
        []
    );
    let getError = localStorage.getItem("bulkConError");

    return (
        <div className="custom-tooltip">
            <p>
                <span>{getError}</span>
            </p>
        </div>
    );
};