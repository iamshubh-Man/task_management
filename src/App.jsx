import {useEffect, useState} from "react";

function App() {

const colors = ["#ffcccc", "#ccffcc", "#cce5ff", "#fff3cd", "#f8d7da"];
const [bgColor,setBgColor] = useState("#f4f7fa");
const changeBg = () => {
  const randomColor = colors[Math.floor(Math.random()*colors.length)];
  setBgColor(randomColor);
};












  const [time,setTime]=useState(new Date().toLocaleTimeString());
  const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Dream big and dare to fail.",
    "Push yourself, because no one else is going to do it for you.",
    "Believe in yourself and all that you are.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Live Young and Live Healthy",
    "Live Every Moment"
  ];
  const [quote, setQuote] = useState(quotes[0]);
  const newQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const myName="Shubham";
  const myHome="Akluj";
  const num1=10;
  const num2=20;
  const student={name:"shubham",age:25,marks:77,address:"akluj"};
  const names=["RAM","LAKAHN","HANUMAN","SUGRIV","DASHANAN"];
  const numbers=["One","Two","Three","Four","Five"];
  function fun1(){
    return "All is Well";
  }
  function fun2(){
    return "We are Having the Good in Life Now";
  }
  const fun3=()=>{
    alert ("You have Clicked on Button");
  }
  const greeting=()=>{
    const hrs=new Date().getHours();
    if(hrs<12){
      return "Good Morning";
    }
    else if(hrs>12 && hrs<18){
      return "Good Afternoon";
    }
    else{
      return "Good Evening";
    }
  };
  const greet=()=>"Namaste, I am React!!!";
  const[count,setCount]=useState(0);











  return (

    <div style={{ backgroundColor: bgColor, minHeight: "100vh", padding: "20px" }}>
    <button onClick={changeBg}>Change Background Color</button>
    <h3>Quote of the Moment</h3>
    <p>{quote}</p>
    <button onClick={newQuote}>New Quote</button>
    <h3>⏰ Current Time</h3>
    <h2>{time}</h2>
    <h2>{useEffect}</h2>
    <h3>Count Exmaple</h3>
    <h3>Count:{count}</h3>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <button onClick={()=>setCount(count-1)}>Decrement</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    <br /><hr />
    <h3>Hello &  {greet()}</h3>
    <br /><hr />
    <h3>Hello  {greeting()}</h3>
  <hr /><br />
  <h3>{fun3}</h3>
  <br /><hr />
  <h3>{fun2()}</h3>
  <br /><hr />
  <h3>{fun1()}</h3>
  <br /><hr />
  <ol>
    {
      numbers.map((num)=>(
        <li>{num}</li>
      ))
    }
  </ol>
  <hr /><br />
  <ol>
    {
      names.map((name)=>(
      <li>{name}</li>
      ))
    }
  </ol>
  <hr /><br />
  <h1>This is Student Data:</h1>
  NAME:{student.name}
  <hr />
  AGE:{student.age}
<hr />
MARKS:{student.marks}
<hr /> 
ADDRESS:{student.address}    
<hr /><br />
<h3>The Addition of num1 & num2 is:{num1+num2}</h3>
<h3>Name of My Home is:{myHome}</h3> 
<hr /><br />
<h3>Name of My is:{myName}</h3>
    </div>
  )
}

export default App
