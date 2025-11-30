import React from "react";

export default function Pagination({ page, totalPages, onPage }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="pagination-container" style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <ul style={{ display: "flex", listStyle: "none", padding: 0, gap: "8px" }}>
        
        {/* Prev Button */}
        <li>
          <button
            disabled={page === 1}
            onClick={() => onPage(page - 1)}
            style={{
              padding: "8px 14px",
              background: page === 1 ? "#ddd" : "#007bff",
              border: "none",
              cursor: page === 1 ? "not-allowed" : "pointer",
              color: "white",
              borderRadius: "6px",
            }}
          >
            Prev
          </button>
        </li>

        {/* Page Numbers */}
        {pages.map((num) => (
          <li key={num}>
            <button
              onClick={() => onPage(num)}
              style={{
                padding: "8px 14px",
                background: num === page ? "#0056b3" : "#f0f0f0",
                border: "1px solid #ccc",
                cursor: "pointer",
                color: num === page ? "white" : "#333",
                borderRadius: "6px",
                fontWeight: num === page ? "bold" : "normal",
              }}
            >
              {num}
            </button>
          </li>
        ))}

        {/* Next Button */}
        <li>
          <button
            disabled={page === totalPages}
            onClick={() => onPage(page + 1)}
            style={{
              padding: "8px 14px",
              background: page === totalPages ? "#ddd" : "#007bff",
              border: "none",
              cursor: page === totalPages ? "not-allowed" : "pointer",
              color: "white",
              borderRadius: "6px",
            }}
          >
            Next
          </button>
        </li>

      </ul>
    </div>
  );
}
