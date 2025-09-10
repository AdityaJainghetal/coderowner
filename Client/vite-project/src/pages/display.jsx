import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchConfigById } from "./redux/fetchConfigSlice.js";

const Display = () => {
  const [configId, setConfigId] = useState("");
  const dispatch = useDispatch();

  const {
    config: configData,
    loading,
    error,
  } = useSelector((state) => state.config);

  const handleFetch = () => {
    if (!configId.trim()) {
      toast.error("Please enter Config ID");
      return;
    }
    dispatch(fetchConfigById(configId));
  };

  useEffect(() => {
    if (configData) {
      toast.success("Config fetched successfully!");
    }
    if (error) {
      toast.error(error);
    }
  }, [configData, error]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          Fetch Config
        </h2>

        <label className="block mb-2 font-semibold">
          Config To Load (configId):
        </label>
        <input
          type="text"
          value={configId}
          onChange={(e) => setConfigId(e.target.value)}
          className="border p-2 w-full rounded"
          placeholder="Enter configId"
        />

        <button
          onClick={handleFetch}
          className={`mt-4 px-4 py-2 rounded text-white ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
          disabled={loading}
        >
          {loading ? "Fetching..." : "Submit"}
        </button>

        {configData && Object.keys(configData).length > 0 && (
          <div className="mt-6 bg-white p-4 border rounded text-black shadow-md">
            <h3 className="font-bold mb-2">Config Data:</h3>
            <pre className="whitespace-pre-wrap">
              {JSON.stringify(configData, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Display;
