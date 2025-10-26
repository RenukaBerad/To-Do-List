import "./CSS/TODOItems.css"
import tick from './Assets/tick.svg'
import cross from './Assets/cross.svg'
import untick from './Assets/untick.svg'

export const TODOItems = ({no,display,text,settodos}) => {
   
  const deleteToDo = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo) => 
      todo.no!==no
     );
    settodos(data);
  }
  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("todos"));
    for(let i=0;i<data.length;i++){
      if(data[i].no===no){
        if(data[i].display===""){
          data[i].display = "line-through"
        }
        else{
          data[i].display = ""
        }
        break;
      }
    }
    settodos(data);
  }
  return (
    <div className="todoitems">
      <div className={`todoitems-container ${display}`} onClick={() => {
        toggle(no);
      }}>
        {display===""?<img src={tick} alt="" /> : <img src={untick} alt="" /> }
        
        <div className="todoitems-text">{text}</div>
      </div>
      <img className="todoitems-cross-icon" onClick={ () => {
        {deleteToDo(no)}
      }} src={cross}alt="" />
    </div>
  )
}
