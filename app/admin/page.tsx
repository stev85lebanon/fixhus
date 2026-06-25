import client from "@/lib/mongodb";
import AutoRefresh from "@/components/AutoRefresh";
import QuotesList from "@/components/QuotesList";
import AdminGuard from "@/components/AdminGuard";
import LogoutButton from "@/components/LogoutButton";
export default async function AdminPage() {
  await client.connect();

  const db = client.db("fixhus");

  const quotes = await db
    .collection("quote_requests")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  const serializedQuotes = quotes.map((quote) => ({
    _id: quote._id.toString(),
    name: quote.name,
    email: quote.email,
    phone: quote.phone,
    service: quote.service,
    description: quote.description,
    status: quote.status,
    createdAt: quote.createdAt?.toISOString() || "",
    contactedAt: quote.contactedAt?.toISOString(),
    completedAt: quote.completedAt?.toISOString(),
  }));
  const serviceLabels: Record<string, string> = {
    "tv-mounting": "📺 TV Mounting",
    "furniture-assembly": "🪑 Furniture Assembly",
    "moving-assistance": "📦 Moving Assistance",
    "garden-services": "🌿 Garden Services",
    "home-repairs": "🔧 Home Repairs",
    "hedge-trimming": "✂️ Hedge Trimming",
    "handyman-tasks": "🛠️ Handyman Tasks",
    "waste-removal": "🗑️ Waste Removal",
  };
  const totalQuotes = quotes.length;

  const newQuotes = quotes.filter((quote) => quote.status === "new").length;

  const contactedQuotes = quotes.filter(
    (quote) => quote.status === "contacted",
  ).length;

  const completedQuotes = quotes.filter(
    (quote) => quote.status === "completed",
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-8">
      <AdminGuard />
      <AutoRefresh />
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">FixHus CRM</h1>

          <p className="text-gray-500 mt-1">
            Manage quote requests and customer leads
          </p>
        </div>

        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border">
          <span className="text-sm text-gray-500">
            Last updated: {new Date().toLocaleTimeString("da-DK")}
          </span>
        </div>
        <LogoutButton />
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Total Leads</p>
          <h2 className="text-3xl font-bold">{totalQuotes}</h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">New</p>
          <h2 className="text-3xl font-bold text-blue-600">{newQuotes}</h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Contacted</p>
          <h2 className="text-3xl font-bold text-yellow-600">
            {contactedQuotes}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-600">
            {completedQuotes}
          </h2>
        </div>
      </div>
      {/* Quotes */}
      <QuotesList quotes={serializedQuotes} />
    </div>
  );
}
