import {useEffect, useRef, useState} from 'react'
import './style.css'
function Hobbies({hobbiespropp,setHobbiespropp}){
  const[flag,setFlag] =  useState(false)
  const[field,setField] = useState("")
  function addHobbiesField(){
     setField("")
     setFlag(!flag)
  }
  function saveField(){
    let value=[...hobbiespropp]
    if(field)
       value.push(field)
    setFlag(!flag)
    setHobbiespropp(value)
  }
  return(
    <>
     {flag?
     <>
       <div className='forAddHobbies' style={{display:"flex"}}>
        <input style={{width:"100%"}} onChange={(event)=>{setField(event.target.value)}} type='text' />
       </div>
       <input style={{marginTop:"10px"}} onClick={saveField} type="submit" value="save"/>
     </>:
     <input style={{marginTop:"10px"}} onClick={addHobbiesField} type="submit" value="add hobbies"/>
     }
    </>
  )
}
function Form(
  { nameprop,
    setNameprop,
    emailprop,
    setEmailprop,
    ageprop,
    setAgeprop,
    hobbiesprop,
    setHobbiesprop,
    hobbieserror}){
    const reff = useRef()
    const reff2=useRef()
    const reff3=useRef()
    function deleteItem(index){
       let arr=[]
       hobbiesprop.forEach((element,ind)=>{
          if(ind!==index)
            arr.push(element)
       })
       setHobbiesprop(arr)
    }
    useEffect(()=>{
        if(hobbiesprop.length===0){
          reff.current.value=""
          reff2.current.value=""
          reff3.current.value=""
        }
    },[hobbiesprop])

    return(
      <div className='formFields'>
        <div>name</div>
        <div style={{display:"flex"}}>
            <input ref={reff} onChange={(event)=>{setNameprop(event.target.value)}} type='text'/>
        </div>
        <div>{nameprop}</div>
        <div>email</div>
        <div style={{display:"flex"}}>
            <input ref={reff2} onChange={(event)=>{setEmailprop(event.target.value)}} type='text'/>
        </div>
        <div>{emailprop}</div>
        <div>age</div>
        <div style={{display:"flex"}}>
            <input ref={reff3} onChange={(event)=>{setAgeprop(event.target.value)}} type='text'/>
        </div>
        <div>{ageprop}</div>
        <div className='setHobbies'>
          {hobbiesprop.map((item,index)=><div className='forInputHobbies' key={index}>{item} <input className='deletebtn' onClick={()=>{deleteItem(index)}} type="button" value="X"/></div>)}
          <span><Hobbies hobbiespropp={hobbiesprop} setHobbiespropp={setHobbiesprop}/></span>
        </div>
        <div>{hobbieserror}</div>
      </div>
    )
}
function ForHobbies({data}){
    return(
      <div style={{marginRight:"5px"}}>{data}</div>
    )
}
function LogCard({data}){
    return(
        <div className='logcard'>
           <span>Name</span> <div>{data[0]}</div>
           <span>Email</span> <div>{data[1]}</div>
           <span>Age</span> <div>{data[2]}</div>
           <span>Hobbies</span>
           <div style={{display:"flex",flexDirection:"column"}}>{data[3].map((item,index)=><ForHobbies key={index} data={item}/>)}</div>
        </div>
    )
}
function ShowLogData({logData}){
    return (
      <div className='mainlog'>
        {logData.map((item,index)=><LogCard key={index} data={item}/>)}
      </div>
    )
}
function SetToDo({list,fun}){
    const[field,setField] = useState()
    function addToDo(){
        const value=[...list]
        value.push(field)
        fun(value)
    }
    return(
       <div style={{display:"flex",justifyContent:"space-between",marginBottom:"10px"}}>
          <input style={{borderRadius:"10px",borderWidth:"1px",borderStyle:"solid"}} type="text" onChange={(event)=>setField(event.target.value)}/>
          <input style={{backgroundColor:"green",border:"none",fontWeight:"bold",color:"white",width:"100px",height:"30px",borderRadius:"10px"}}  onClick={addToDo} type="submit"/>
       </div>
    )
}
function PrintToDo({value,data,fun,list}){
    function deletePerform(){
        const li=[]
        list.forEach((item,index)=>{
          if(index!==value)
            li.push(item)
        })
        fun(li)
    }
    return(
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"10px"}}>
            <div>{data}</div>
            <button style={{backgroundColor:"red",border:"none",fontWeight:"bold",color:"white",width:"100px",height:"30px",borderRadius:"10px"}}  onClick={deletePerform}>delete</button>
        </div>
    )
    
}
function UserRegistration() {
  const[name,setName] = useState("")
  const[nameerr,setNameError] = useState("")
  const[email,setEmail] = useState("")
  const[emailerr,setEmailError] = useState("")
  const[age,setAge] = useState("")
  const[ageerr,setAgeError] = useState("")
  const[hobbies,setHobbies] = useState([])
  const[hobieserr,setHobbiesError] = useState("")
  const[log,setLog] = useState([])
  const[tolist,setTodo]=useState([])
  const displayObject=[]
  function submitfunc(){
    if(!name)
       setNameError("name is required")
    else{
       setNameError("")
    }
    if(!email)
       setEmailError("email is required")
    else
       setEmailError("")
    if(!age)
       setAgeError("age is required")
    else
       setAgeError("")
    if(hobbies.length===0)
       setHobbiesError("atleat one hobbies is required")
    else
       setHobbiesError("")
    if(name&&email&&age&&hobbies.length!=0){
       addData();
    }
  }
  function addData(){
    displayObject.push(name)
    displayObject.push(email)
    displayObject.push(age)
    displayObject.push(hobbies)
    const vaaa=[...log]
    vaaa.push(displayObject)
    setLog(vaaa)
    setName("")
    setAge("")
    setEmail("")
    setHobbies([])
  }
  return (
    <div>
        <h1 style={{textAlign:"center"}}>User Registration</h1>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{display:"flex",gap:"20px"}}>
                <div>
                    <Form 
                    nameprop={nameerr}
                    setNameprop={setName}
                    emailprop={emailerr}
                    setEmailprop={setEmail}
                    ageprop={ageerr}
                    setAgeprop={setAge}
                    hobbiesprop={hobbies}
                    hobbieserror={hobieserr}
                    setHobbiesprop={setHobbies}
                    />
                    <input className='submit-btn' onClick={()=>{submitfunc()}} type="submit" />
                </div>
                {log.length!=0&&<ShowLogData logData={log}/>}
            </div>
        </div>
        <h1 style={{textAlign:"center"}}>To Do List</h1>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div className='toDoList'>
                <SetToDo list={tolist} fun={setTodo}/>
                {tolist.map((item,index)=><PrintToDo key={index} value={index} data={item} fun={setTodo} list={tolist}/>)} 
            </div>
        </div>
    </div>

  )
}

export default UserRegistration
