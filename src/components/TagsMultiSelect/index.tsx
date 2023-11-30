import { useGetAllTagsQuery } from "@/store/features/api/apiSlice";
import { Form } from "react-bootstrap";
import { Controller } from "react-hook-form";
import Select from "react-select";

type PropType = {
  defaultValue?: any;
  placeholder?: string;
  name: string;
  control: any;
};

const TagsMultiSelect = ({
  defaultValue,
  placeholder,
  name,
  control,
}: PropType) => {
  const { data: tags } = useGetAllTagsQuery([]);

  const TagList = tags?.data.tags.map((tag: any) => ({
    value: tag.guid,
    label: tag.name,
  }));

  return (
    <>
      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange, value, ref } }) => (
          <Select
            isMulti
            name={name}
            ref={ref}
            placeholder={placeholder}
            options={TagList}
            value={value}
            onChange={(e: any) => onChange(e.map((c: any) => c))}
          />
        )}
      />
    </>
  );
};

export default TagsMultiSelect;
