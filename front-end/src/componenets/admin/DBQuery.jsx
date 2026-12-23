import { useState } from "react";
import axios from "axios";
import { getDBResult } from "../../services/aiServices";

function DBQuery() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [quest, setQuest] = useState("");

  const handlePrompt = async () => {
    setLoading(true);
    await getDBResult(quest)
      .then((response) => {
        setResponse(response.data.answer);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <div className="d-flex justify-content-center mb-3">
        <div className="col-8 card" hidden={!response}>
          <p>{response}</p>
        </div>
      </div>

      <div className="container card py-4 col-9 mb-5 bg-secondary rounded-4">
        <form>
          <div className="d-flex flex-row gap-2">
            <div className="col-9">
              <textarea
                className="form-control border-dark"
                placeholder="type-your queries"
                value={quest}
                onChange={(e) => setQuest(e.target.value)}
              />
            </div>

            <div className="d-flex mt-auto gap-2">
              <button className="btn btn-sm btn-light border-dark rounded-5">
                <i className="bi bi-x"></i>
              </button>
              <button
                className="btn btn-sm btn-dark rounded-5"
                type="submit"
                onClick={handlePrompt}
                disabled={loading}
              >
                <i className="bi bi-arrow-up"></i>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
export default DBQuery;
