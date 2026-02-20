import foto from "./assets/foto.png";
import "./App.css";
import { useEffect, useState } from "react";
import { FetchData } from "./Services/api";

function App() {
  const [data, setData] = useState([]); // ✅ აქ იყო შეცდომა
  const questions = [
    "How many team members can I invite?",
    "What is the maximum file upload size?",
    "How do I reset my password?",
    "Can I cancel my subscription?",
    "Do you provide additional support?",
  ];

  useEffect(() => {
    FetchData(setData);
  }, []);

  return (
    <>
      <div className="box">
        <div className="foto">
          <img src={foto} alt="foto" />
        </div>

        <div className="text">
          <p className="fq">FAQ</p>
        </div>
        <div className="use">
          {data.slice(0, 5).map((el, index) => {
            return (
              <div className="inde" key={index}>
                <p className="qu">{questions[index]}</p>
                <p className="tw">{el.quote}</p>
                <p className="oo">Author: {el.author}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
