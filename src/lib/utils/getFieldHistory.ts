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
