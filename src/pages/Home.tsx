import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../index.css"; // 👈 add this

const Home = () => {
 const [alldata, setalldata] = useState([]);
  const navigate = useNavigate();

  function display() {
    axios.get("http://127.0.0.1:8082/getalldata/").then((response) => {
      setalldata(response.data);
    });
  }

  useEffect(() => {
    display();
  }, []);

  return (
    <div className="container">
      {Object.entries(alldata).map(([key, val]) => {
        return (
          <div key={key} className="category-block">
            <h1 className="category-title">{key}</h1>
            <div className="items-list">
              {val.map((value, i) => (
                <Link key={i} to={`/displaycard/${value}`} className="item-link">
                  {value}
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
