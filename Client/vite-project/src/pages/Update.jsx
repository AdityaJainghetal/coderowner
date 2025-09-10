import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { updateRemark, resetState } from "./redux/updateConfiguration.js";

export default function Update() {
  const [configId, setConfigId] = useState("");
  const [remark, setRemark] = useState("");
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(
    (state) => state.updateRemark
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!configId.trim() || !remark.trim()) {
      toast.error("❌ Both fields are required");
      return;
    }
    dispatch(updateRemark({ configId, remark }));
  };

  useEffect(() => {
    if (success) {
      toast.success("✅ Remark updated successfully!");
      setConfigId("");
      setRemark("");
      dispatch(resetState());
    }
    if (error) {
      toast.error(`❌ ${error}`);
      dispatch(resetState());
    }
  }, [success, error, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          Update Remark
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Configuration ID
            </label>
            <input
              type="text"
              value={configId}
              onChange={(e) => setConfigId(e.target.value)}
              placeholder="Enter configuration ID"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none transition duration-200"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Remark
            </label>
            <textarea
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter remark"
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none transition duration-200 resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-xl font-semibold text-lg transition duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed text-gray-700"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
            disabled={loading}
          >
            {loading ? "Updating..." : "Submit"}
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
}
