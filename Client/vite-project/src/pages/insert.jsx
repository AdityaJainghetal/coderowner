import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  createConfiguration,
  resetStatus,
} from "./redux/configurationSlice.js";

const Insert = () => {
  const [configurationId, setConfigurationId] = useState("");
  const [grid, setGrid] = useState("");
  const [remark, setRemark] = useState("");

  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(
    (state) => state.configurations
  );

  useEffect(() => {
    if (success) {
      toast.success("✅ Configuration created successfully!");
      setConfigurationId("");
      setGrid("");
      setRemark("");
      dispatch(resetStatus());
    }
    if (error) {
      toast.error(`❌ ${error}`);
      dispatch(resetStatus());
    }
  }, [success, error, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const parsedGrid = JSON.parse(grid);
      dispatch(
        createConfiguration({ configurationId, grid: parsedGrid, remark })
      );
    } catch {
      toast.error("Invalid JSON format for grid!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-lg p-8 bg-white rounded-2xl shadow-xl border border-gray-200">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          Create Configuration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Configuration ID
            </label>
            <input
              type="text"
              value={configurationId}
              onChange={(e) => setConfigurationId(e.target.value)}
              placeholder="Enter configuration ID"
              className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Grid (as JSON array)
            </label>
            <textarea
              value={grid}
              onChange={(e) => setGrid(e.target.value)}
              placeholder='e.g. [["sym1","sym2"],["sym3","sym4"]]'
              rows="4"
              className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              required
            ></textarea>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Remark
            </label>
            <input
              type="text"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter remark"
              className="w-full px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg font-semibold transition duration-200 shadow-md ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </form>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
        />
      </div>
    </div>
  );
};

export default Insert;
