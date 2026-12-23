import "../../services/aiServices";
import { useState } from "react";
import { getResult } from "../../services/aiServices";

function Chat() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    await getResult(text)
      .then((r) => {
        setResponse(r.data);
        console.log(r.data);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };
  return (
    <div>
      <div className="d-flex justify-content-center mt-5">
        <div className="col-8 card">
          <p>{response}</p>
        </div>
      </div>

      <div className="container card py-4 col-6 mt-5 rounded-4">
        <form>
          <div className="d-flex flex-row">
            <div className="col-10">
              <textarea
                className="form-control border-false"
                placeholder="text-your query"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <div className="mt-auto">
              <button className="btn" onClick={() => setResponse("")}>
                clear
              </button>
              <button
                className="btn btn-sm btn-dark rounded-5"
                type="button"
                onClick={handleSubmit}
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
export default Chat;
