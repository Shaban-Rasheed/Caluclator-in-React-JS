import { useState } from "react";

const Calculators = () => {
  const [data, setData] = useState("");
  const click = (event) => {
    console.log(event.target.value);
    setData(data.concat(event.target.value));
  };
  5;
  const equal = () => {
    setData(eval(data).toString());
  };
  const Back = () => {
    setData(data.slice(0, -1));
  };
  const Ac = () => {
    setData("");
  };
  function handleOperatorClick(e) {
    const operator = e.target.value;
    setData(data + operator);
    const lastChar = data.slice(-1);

    if (["+", "-", "*", "/", ".", "%"].includes(lastChar)) {
      setData(data.slice(0, -1) + operator);
    } else {
      setData(data + operator);
    }
  }

  return (
    <>
      <div className="container">
        <div>
          <input placeholder="0" value={data} />
        </div>
        <br />

        <button value="(">(</button>
        <button onClick={click} value=")">
          )
        </button>
        <button onClick={handleOperatorClick} value="%">
          %
        </button>
        <button onClick={Ac}>AC</button>

        <button onClick={click} value="7">
          7
        </button>
        <button value="8" onClick={click}>
          8
        </button>
        <button value="9" onClick={click}>
          9
        </button>
        <button value="*" onClick={handleOperatorClick}>
          *
        </button>

        <button value="4" onClick={click}>
          4
        </button>
        <button value="5" onClick={click}>
          5
        </button>
        <button value="6" onClick={click}>
          6
        </button>
        <button value="-" onClick={handleOperatorClick}>
          -
        </button>

        <button value="1" onClick={click}>
          1
        </button>
        <button value="2" onClick={click}>
          2
        </button>
        <button value="3" onClick={click}>
          3
        </button>
        <button onClick={handleOperatorClick}>+</button>

        <button onClick={click}>0</button>
        <button onClick={Back}>Back</button>
        <button onClick={equal} value="=">
          =
        </button>
        <button value="/" onClick={handleOperatorClick}>
          /
        </button>
      </div>
    </>
  );
};

export default Calculators;
