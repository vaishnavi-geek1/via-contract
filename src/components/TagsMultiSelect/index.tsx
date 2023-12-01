import { useGetAllTagsQuery } from "@/store/features/api/apiSlice";
import { Controller } from "react-hook-form";
import Select from "react-select";

type PropType = {
  placeholder?: string;
  control: any;
  value?: any;
};

const TagsMultiSelect = ({ placeholder, control, value }: PropType) => {
  const { data: tags } = useGetAllTagsQuery([]);

  const TagList = tags?.data.tags.map((tag: any) => ({
    value: tag.guid,
    label: tag.name,
  }));

  return (
    <>
      <Controller
        control={control}
        name="tags"
        render={({ field: { onChange, value, ref } }) => (
          <Select
            isMulti
            name="tags"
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
