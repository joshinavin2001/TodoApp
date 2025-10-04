import React, { useState } from 'react'



const App = () => {
  const [time,setTime]=useState("")
  const [desc,setDesc]=useState("")
  const [mainTask,setMainTask]=useState([])
  const submitHandler=(e)=>{
  setMainTask([...mainTask,{time,desc}])
  e.preventDefault()
  setDesc("")
  setTime("")
  console.log(desc)
  console.log(time)
  
  }
  const deleteHandle =(i)=>{
      let copyMain=[...mainTask]
      copyMain.splice(i,1)
      setMainTask(copyMain)
  }
  let rendarTask = <h2 className='text-2xl font-bold text-white text-center'>No Task Available Now....?</h2>
 if(mainTask.length>0){
   rendarTask= mainTask.map((elem,i)=>{
   return <div className='flex justify-between p-5 items-start gap-4 ' key={i}>
    
    <h2 className='text-white font-bold text-sm md:text-2xl  break-words w-1/4 '> {elem.time} </h2>
    <h2 className='text-white font-bold text-sm md:text-2xl break-words w-1/4'>
      {elem.desc}
    </h2>
   <button
                  onClick={() => deleteHandle(i)}
                  className="bg-red-600 font-bold text-white md:px-2 p-1 rounded cursor-pointer active:scale-95"
                >
             Delete
                </button>
   </div>
  })
 }
  return (
    <>
    <div className='flex justify-center mt-20'>
       <div className='bg-slate-500 w-1/2 overflow-x-hidden  rounded-[10px]'>
        <div className='text-2xl text-white font-bold text-center my-1'><h2>Daily Routine TodoList</h2></div>
        <form onSubmit={submitHandler} className='text-center'>
          <input value={time} onChange={(e)=>{setTime(e.target.value)}} className='m-2 bg-white rounded p-1 border-none outline-none' type="text" placeholder='Enter Time'  />
           <input value={desc} onChange={(d)=>{setDesc(d.target.value)}} className='m-2 bg-white rounded p-1 border-none outline-none' type="text" placeholder='Enter What To Do...?'  />
           <button className='bg-red-600 font-bold px-2 text-white p-1 rounded active:scale-95 cursor-pointer'>AddTask</button>
        </form>
        <div className={`flex bg-red-600 gap-3 mt-2 sm:mt-0 md:gap-65 mx-2 sm:mx-5 p-2 rounded font-bold text-sm lg:text-2xl text-white ${mainTask.length>0?"block":"hidden"} `}>
      <h2>Time</h2>
      <h2>What To Do...?</h2>
    </div>
        {rendarTask}
       </div>
    </div>
    </>
  )
}

export default App
