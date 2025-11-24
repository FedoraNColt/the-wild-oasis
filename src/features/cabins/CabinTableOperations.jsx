import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

const filterOptions = [
  { value: "all", label: "All" },
  { value: "with-discount", label: "With discount" },
  { value: "no-discount", label: "No discount" },
];

const sortByOptions = [
  { value: "name-asc", label: "Sort by Name (A-Z)" },
  { value: "name-desc", label: "Sort by Name (Z-A)" },
  { value: "regularPrice-asc", label: "Sort by Price (lowest first)" },
  { value: "regularPrice-desc", label: "Sort by Price (highest first)" },
  {
    value: "maxCapacity-asc",
    label: "Sort by Capacity (lowest first)",
  },
  {
    value: "maxCapacity-desc",
    label: "Sort by Capacity (highest first)",
  },
  {
    value: "discount-asc",
    label: "Sort by Discount (lowest first)",
  },
  {
    value: "discount-desc",
    label: "Sort by Discount (highest first)",
  },
];

function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter filterField="discount" options={filterOptions} />
      <SortBy options={sortByOptions} />
    </TableOperations>
  );
}

export default CabinTableOperations;
