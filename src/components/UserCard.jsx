import "./Usercard.css"

function UserCard({details}){
   console.log(details)
   return(
     <div className="userCard">
        <div className="imageDiv" style={{width:"100px",borderRadius:"50px"}}>
            <img className="imgEle" width={100} src={details.avatar}/>
        </div>
        <div className="forGridLayout">
            <div>
               <span className="forLables">Name </span>{details.uname}
            </div>
            <div>
               <span className="forLables">age </span>{details.age}
            </div>
            <div>
               <span className="forLables">city </span>{details.location}
            </div>
        </div>


     </div>
   )
}

export default UserCard