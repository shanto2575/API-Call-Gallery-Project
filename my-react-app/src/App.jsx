                      import React from 'react'

// function FruitLIst(){
//   const fruits = ["Apple", "Banana", "Mango"];
//   const btnClick=(item)=>{
//     alert(`You click ${item}`)
//   };
//   return(
//     <div>
//       {fruits.map((item,index)=>(
//         <button key={index} onClick={()=>btnClick(item)}>{item}</button>
//       ))}
//     </div>
//   )
// }

// function NumberList(){
//   const number=[10,30,40,50];
// return(
//   <ul>
//     {number.map((num,index)=>(
//       <li key={index} style={{color:num>30 ? 'red':'green'}}>
//         {num}
//       </li>
//     ))}
//   </ul>
// )
// }


// function UserHobbies(car){
//   return(
//     <h3 style={{color:'red'}}>i am a {car.brand}!</h3>
//   )
// }
//   function Garage(){
//     return(
//       <div>
//       <h2>who live in my Garage!</h2>
//       <UserHobbies brand="BMW"/>
//       <UserHobbies brand="Audi"/>
//       <UserHobbies brand="Tesla"/>
//       </div>
//     );
//   }

// class Car extends React.Component{
//   render(){
//     return(
//       <h2>I am a {this.props.brand} car!</h2>
//     )
//   }
// }
// class Garage extends React.Component{
//     render(){
//       return(
//         <div>
//           <h1>who live in my dad  Garage!</h1>
//           <Car brand='Audi'/>
//           <Car brand='BMW'/>
//         </div>
//       )
//     }
//   }

// class Car extends React.Component{
//   constructor(props){
//     super(props);
//     this.state={
//       brand:'BMW',
//       color:'red',
//       model:'Mustang',
//       year:'1949'
//     }
//   }
//   colorChange=()=>{
//     this.setState({brand:'audi'})
//     this.setState({color:'pink'});
//     this.setState({model:'ninja'})
//     this.setState({year:'1995'})
//   }
//   componentDidMount(){
//     setTimeout(()=>{
//       this.setState({color:'blue'})
//       this.setState({year:'2000'})
//     },3000)
//   }
//   render(){
//     return(
//       <div>
//         <h2>My Car {this.state.brand}</h2>
//         <p>It is a {this.state.color} color { this.state.model} model From {this.state.year}
//         </p>
//         <button type='button' onClick={this.colorChange}>color change</button>
//       </div>
//     )
//   }
// }


class Car extends React.Component{
  constructor(props){
    super(props);
    this.state={color:'hot'}
  }
  componentDidMount(){
    setTimeout(()=>{
      this.setState({color:'Pink'})
    },3000);
  }
  getSnapshotBeforeUpdate(prevProps,prevState){
    document.getElementById('p1').innerHTML=
    'Before the update, tha color was  ' + prevState.color;
  }
  componentDidUpdate(){
    document.getElementById('p2').innerHTML=
    'the Updated favorite is ' + this.state.color;
  }
  render(){
    return(
      <div>
        <h3>My favorite color is a {this.state.color}</h3>
        <p id='p1' style={{color:'hotpink'}}></p>
        <p id='p2' style={{color:'pink'}}></p>
      </div>
    )
  }
}
export default Car;
