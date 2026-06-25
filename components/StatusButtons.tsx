"use client";

type StatusButtonsProps = {
  id: string;
  status: string;
};

export default function StatusButtons({ id, status }: StatusButtonsProps) {
  const updateStatus = async (status: string) => {
    if (status === "completed") {
      const confirmed = window.confirm(
        "Are you sure you want to mark this job as completed?",
      );

      if (!confirmed) return;
    }

    await fetch(`/api/quotes/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    window.location.reload();
  };

  return (
    <div className="mt-4 flex gap-2">
      {status === "new" && (
        <button
          onClick={() => updateStatus("contacted")}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Contacted
        </button>
      )}

      {status === "contacted" && (
        <button
          onClick={() => {
            if (confirm("Mark this quote as completed?")) {
              updateStatus("completed");
            }
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Completed
        </button>
      )}
    </div>
  );
}
