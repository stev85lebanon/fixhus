"use client";
import { useState } from "react";

import StatusButtons from "./StatusButtons";
type Quote = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  status: string;
  createdAt: string;
  contactedAt?: string;
  completedAt?: string;
};

type Props = {
  quotes: Quote[];
};
export default function QuotesList({ quotes }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      quote.name.toLowerCase().includes(search.toLowerCase()) ||
      quote.email.toLowerCase().includes(search.toLowerCase()) ||
      quote.phone.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filter === "all" || quote.status === filter;

    const matchesService =
      serviceFilter === "all" || quote.service === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  const emptyMessages: Record<string, string> = {
    all: "No quotes found.",
    new: "📭 No new leads at the moment.",
    contacted: "📞 No contacted customers.",
    completed: "✅ No completed jobs yet.",
  };
  return (
    <>
      <div className="mb-8">
        <input
          type="text"
          placeholder="🔍 Search name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl p-4 bg-white"
        />
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg transition ${
            filter === "all"
              ? "bg-black text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("new")}
          className={`px-4 py-2 rounded-lg transition ${
            filter === "new"
              ? "bg-blue-600 text-white"
              : "bg-blue-100 text-blue-700 hover:bg-blue-200"
          }`}
        >
          New
        </button>

        <button
          onClick={() => setFilter("contacted")}
          className={`px-4 py-2 rounded-lg transition ${
            filter === "contacted"
              ? "bg-yellow-500 text-white"
              : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
          }`}
        >
          Contacted
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-lg transition ${
            filter === "completed"
              ? "bg-green-600 text-white"
              : "bg-green-100 text-green-700 hover:bg-green-200"
          }`}
        >
          Completed
        </button>
      </div>

      <div className="mb-6">
        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="border rounded-xl p-3 bg-white"
        >
          <option value="all">All Services</option>

          <option value="tv-mounting">📺 TV Mounting</option>

          <option value="furniture-assembly">🪑 Furniture Assembly</option>

          <option value="moving-assistance">📦 Moving Assistance</option>

          <option value="garden-services">🌿 Garden Services</option>

          <option value="home-repairs">🔧 Home Repairs</option>

          <option value="hedge-trimming">✂️ Hedge Trimming</option>

          <option value="handyman-tasks">🛠️ Handyman Tasks</option>

          <option value="waste-removal">🗑️ Waste Removal</option>
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredQuotes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-700">
              {emptyMessages[filter]}
            </h2>

            <p className="text-gray-500 mt-2">Try another search or filter.</p>
          </div>
        ) : (
          filteredQuotes.map((quote) => (
            <div
              key={quote._id}
              className="
    bg-white
    rounded-3xl
    shadow-md
    hover:shadow-xl
    transition
    duration-300
    border
    border-gray-100
    p-6
  "
            >
              <h2 className="text-xl font-bold text-gray-900">{quote.name}</h2>

              <div className="mt-3">
                <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {quote.service}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <p>📧 {quote.email}</p>
                <p>📞 {quote.phone}</p>
              </div>

              <p className="mt-4 text-gray-600">{quote.description}</p>

              <div className="mt-4 text-sm text-gray-500 space-y-1">
                <p>
                  Submitted: {new Date(quote.createdAt).toLocaleString("da-DK")}
                </p>

                {quote.contactedAt && (
                  <p>
                    Contacted:{" "}
                    {new Date(quote.contactedAt).toLocaleString("da-DK")}
                  </p>
                )}

                {quote.completedAt && (
                  <p>
                    Completed:{" "}
                    {new Date(quote.completedAt).toLocaleString("da-DK")}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    quote.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : quote.status === "contacted"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {quote.status}
                </span>
                {quote.status !== "completed" && (
                  <StatusButtons id={quote._id} status={quote.status} />
                )}{" "}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
