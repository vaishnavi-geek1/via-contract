import Select from "react-select";
import makeAnimated from "react-select/animated";

type PropType = {
  options: {}[];
  placeholder?: string;
  defaultValue?: {}[];
};

const animatedComponents = makeAnimated();

const MultiSelect = ({ options, placeholder, defaultValue }: PropType) => {
  return (
    <Select
      closeMenuOnSelect={false}
      components={animatedComponents}
      placeholder={<div className="select-placeholder-text">{placeholder}</div>}
      isMulti
      options={options}
      defaultValue={defaultValue}
      theme={(theme) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary25: '#DEE2E6',
          primary: '#446372',
        },
      })}
    />
  );
};

export default MultiSelect;

{
  /* <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, name, ref } }: any) => (
        <Select
          ref={ref}
          name={name}
          value={options.find((c) => c.value === value)}
          onChange={(e) => onChange(e.map((c: any) => c.value))}
          closeMenuOnSelect={false}
          components={animatedComponents}
          isMulti
          options={options}
        />
      )}
    /> */
}
