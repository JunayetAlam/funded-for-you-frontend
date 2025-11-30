"use client";
import { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";

type CustomSearchProps<T> = {
  data: T[];
  render: (item: T) => React.ReactNode;
  isLoading?: boolean;
  onClick: (item: T) => void;
};

function CustomSearch<T>({
  data,
  render,
  isLoading,
  onClick,
}: CustomSearchProps<T>) {
  const [query, setQuery] = useState("");

  return (
    <div className="w-full">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="border rounded px-3 py-2 w-full"
      />

      <Card className="absolute bg-card top-full mt-3 w-full gap-0 p-0 rounded-md overflow-hidden border-border shadow max-h-60 overflow-y-auto">
        {isLoading ? (
          <p className="p-2">Loading...</p>
        ) : !data?.length ? (
          <p className="p-2">No results found.</p>
        ) : (
          data.map((item, index) => (
            <button
              key={index}
              onClick={() => onClick(item)}
              type="button"
              className="text-start bg-card py-2 px-3 border-b last:border-b-0 hover:bg-secondary w-full">
              {render(item)}
            </button>
          ))
        )}
      </Card>
    </div>
  );
}

export default CustomSearch;
