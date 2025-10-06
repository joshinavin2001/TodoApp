import React, { useState } from "react";
const App = () => {
  const [time, setTime] = useState("");
  const [desc, setDesc] = useState("");
  const [mainTask, setMainTask] = useState([]);
  const [completed, setCompleted] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    if (time.trim() === "" || desc.trim() === "") {
      alert("Please Enter Time and Description....?");
      return;
    }
    setMainTask([...mainTask, { time, desc }]);
    console.log(time);
    console.log(desc);
    setTime("");
    setDesc("");
  };
  const completeHandle = (i) => {
    let data = mainTask[i];
    setCompleted([...completed, data]);
    deleteHandle(i);
  };
  const deleteHandle = (i) => {
    let copyMain = [...mainTask];
    copyMain.splice(i, 1);
    setMainTask(copyMain);
  };

  return (
    <>
      <div className="flex justify-center  my-20">
        <div className="bg-slate-500 w-92 sm:w-1/2 overflow-x-hidden  rounded-[10px]">
          <div className="text-2xl text-white font-bold text-center my-1">
            <h2>Daily Routine TodoList</h2>
          </div>
          {/* form  */}
          <form onSubmit={(e) => submitHandler(e)} className="text-center">
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="m-2 bg-white rounded p-1 border-none outline-none w-74 md:w-44 lg:w-55"
              type="text"
              placeholder="Enter Time"
            />
            <input
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="m-2 bg-white rounded p-1 border-none outline-none w-74 md:w-44 lg:w-55"
              type="text"
              placeholder="Enter What To Do...?"
            />
            <button className="bg-red-600 font-bold px-2 outline-none text-white p-1 rounded active:scale-95 mb-2 cursor-pointer">
              AddTask
            </button>
          </form>
          {/* //pending tasks  */}
          <div
            className={` ${
              mainTask.length > 0 ? "block" : "hidden"
            } text-center text-2xl text-white font-bold my-5`}
          >
            <h2 className="text-zinc-950">Pending Tasks</h2>
          </div>
          {mainTask.map((t, i) => {
            return (
              <div
                className="flex  justify-between mx-5 py-3 font-bold text-white text-2xl"
                key={i}
              >
                <div className="flex flex-col sm:flex-row w-full sm:w-1/2 justify-between items-start sm:items-center gap-1 sm:gap-10">
                  <h2 className=""> {t.time} </h2>
                  <h2 className=""> {t.desc} </h2>
                </div>

                <div className="flex gap-8">
                  <button
                    onClick={() => {
                      completeHandle(i);
                    }}
                    className="cursor-pointer active:scale-95"
                  >
                    {" "}
                    <img className="w-11" src="./Images/true.png" alt="" />{" "}
                  </button>
                  <button
                    onClick={() => {
                      deleteHandle(i);
                    }}
                    className="cursor-pointer active:scale-95"
                  >
                    {" "}
                    <img
                      className="w-11"
                      src="./Images/false.png"
                      alt=""
                    />{" "}
                  </button>
                </div>
              </div>
            );
          })}
          {/* //completed tasks  */}
          <div
            className={` ${
              completed.length > 0 ? "block" : "hidden"
            } bg-green-500 flex justify-center font-bold  py-5 text-white text-2xl`}
          >
            <h2 className="text-zinc-600">Completed Tasks</h2>
          </div>
          {completed.map((d, i) => {
            return (
              <div
                key={i}
                className="flex justify-between  px-8 py-3 text-2xl bg-green-500  text-white font-bold"
              >
                <div className=" w-32 break-words">
                  <h2> {d.time} </h2>
                </div>

                <div className="w-32 break-words">
                  <h2>{d.desc}</h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
