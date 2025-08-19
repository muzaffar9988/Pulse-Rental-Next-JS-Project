"use client";
import PropertyCard from "./PropertyCard";
import { useState, useEffect } from "react";
import Spinner from "./Spinner";
import Pagination from "./Pagination";

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState(null); // ✅ add error state

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true); // reset loading on page change
        setError(null);   // reset error before new fetch

        const res = await fetch(
          `/api/properties?page=${page}&pageSize=${pageSize}`,
          { method: "GET" }
        );

        if (!res.ok) {
          // ✅ if response is not 200
          throw new Error(`Failed to fetch properties: ${res.statusText}`);
        }

        const data = await res.json();
        setProperties(data.properties || []);
        setTotalItems(data.total || 0);
      } catch (err) {
        console.error("❌ Error fetching properties:", err);
        setError(err.message); // save error
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [page, pageSize]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  // ✅ Show spinner, error, or properties
  if (loading) return <Spinner loading={loading} />;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <section className="px-4 py-6">
      <div className="container-xl lg:container m-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {properties.length === 0 ? (
            <p>No Property Found</p>
          ) : (
            properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))
          )}
        </div>
        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
};

export default Properties;
