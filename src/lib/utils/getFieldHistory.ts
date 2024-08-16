export const getFieldHistory = (arrayOfObjects: any) => {
  function markChangedFields(currentObj: any, nextObj: any): any {
    const updatedObject: any = {};
    for (const key of Object?.keys(currentObj)) {
      const currentValue = currentObj[key];
      const nextValue = nextObj ? nextObj[key] : undefined;
      if (currentValue !== null && currentValue !== undefined) {
        updatedObject[key] = {
          value: currentValue,
          changed: currentValue !== nextValue,
        };
      } else {
        updatedObject[key] = currentValue;
      }
    }
    return updatedObject;
  }

  const modifiedArray: any[] = [];
  if(arrayOfObjects?.length){
    for (let i = arrayOfObjects?.length! - 2; i >= 0; i--) {
      const currentObject = arrayOfObjects[i];
      const nextObject = arrayOfObjects[i + 1];
  
      const changedFields = markChangedFields(currentObject, nextObject);
  
      modifiedArray.unshift(changedFields);
    }
  
    modifiedArray.push(
      markChangedFields(
        arrayOfObjects?.at(arrayOfObjects?.length - 1),
        arrayOfObjects?.at(arrayOfObjects?.length - 1)
      )
    );
    return modifiedArray;
  }
};




const getStudentFieldHistory = (arrayOfObjects: any[]) => {
  function markChangedFields(currentObj: any, nextObj: any): any {
    const updatedObject: any = {};

    for (const key of Object.keys(currentObj)) {
      const currentValue = currentObj[key];
      const nextValue = nextObj ? nextObj[key] : undefined;

      if (Array.isArray(currentValue)) {
        if (currentValue.length > 0 && typeof currentValue[0] === "object") {
          // Handle arrays of objects
          updatedObject[key] = {
            value: currentValue.map((item: any) => {
              const nextItem = nextValue
                ? nextValue.find((next: any) => next.fieldId === item.fieldId)
                : undefined;
              return markChangedFields(item, nextItem);
            }),
            changed: currentValue.some((item: any) => {
              const nextItem = nextValue
                ? nextValue.find((next: any) => next.fieldId === item.fieldId)
                : undefined;
              return item?.value !== nextItem?.value;
            }),
          };
        } else {
          // Handle arrays of primitive values
          updatedObject[key] = {
            value: currentValue,
            changed: JSON.stringify(currentValue) !== JSON.stringify(nextValue),
          };
        }
      } else if (typeof currentValue === "object" && currentValue !== null) {
        updatedObject[key] = markChangedFields(currentValue, nextValue);
      } else {
        if (currentValue !== null && currentValue !== undefined) {
          updatedObject[key] = {
            value: currentValue,
            changed: currentValue !== nextValue,
          };
        } else {
          updatedObject[key] = currentValue;
        }
      }
    }

    return updatedObject;
  }

  const modifiedArray: any[] = [];
  if (arrayOfObjects?.length) {
    for (let i = arrayOfObjects?.length - 2; i >= 0; i--) {
      const currentObject = arrayOfObjects[i];
      const nextObject = arrayOfObjects[i + 1];

      const changedFields = markChangedFields(currentObject, nextObject);

      modifiedArray.unshift(changedFields);
    }

    // Add the final state (no change from last object to itself)
    if (arrayOfObjects?.length > 0) {
      modifiedArray.push(
        markChangedFields(
          arrayOfObjects[arrayOfObjects?.length - 1],
          arrayOfObjects[arrayOfObjects?.length - 1]
        )
      );
    }
  }

  return modifiedArray;
};

export { getStudentFieldHistory };
