import React, { useState } from "react";

const QuantityCounter = () => {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setQty(Math.max(1, qty - 1))}
        className="px-3 py-1 bg-gray-200 rounded"
      >
        -
      </button>
      <span className="px-4">{qty}</span>
      <button
        onClick={() => setQty(qty + 1)}
        className="px-3 py-1 bg-gray-200 rounded"
      >
        +
      </button>
    </div>
  );
};

export default QuantityCounter;
