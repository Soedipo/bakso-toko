export const TableColumn = ({ tableColumns, setOrder }) => {
  const onOrderByDate = () => {
    setOrder((prevOrder) => (prevOrder === "asc" ? "desc" : "asc"));
  };

  return (
    <div className="flex border-b">
      {tableColumns.map(({ title, key, width }) => (
        <div
          key={key}
          onClick={onOrderByDate}
          className={`${width} flex min-w-max items-center px-4 py-2 text-sm 2xl:text-base font-semibold active:bg-zinc-600 hover:bg-zinc-700 cursor-pointer select-none`}
        >
          {title}
        </div>
      ))}
    </div>
  );
};
