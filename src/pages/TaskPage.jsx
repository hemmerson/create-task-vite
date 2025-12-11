import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
  const [seachParams] = useSearchParams();
  const title = seachParams.get("title");
  const description = seachParams.get("description");

  return (
    <div className="w-screen h-screen bg-slate-500 p-6">
      <div className="w-[500px] mx-auto space-y-4">
        <div className="flex justify-center relative">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-slate-400 text-white p-2 rounded-md"
          >
            <ChevronLeftIcon />
          </button>
          <Title>Task Details</Title>
        </div>

        <div className="p-6 bg-slate-200 rounded-md shadow space-y-4">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="text-slate-700">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
