function OrderPlaced(){
    return new Promise((res)=>{
    setTimeout(() =>  {
console.log("Order placed successfully !!");
    res()
  },1000);
});
}


  function OrderAccepted(){
    return new Promise((res)=>{
    setTimeout(() => {
        console.log("Order Accepted by the Restaurent !!");
        res()
    },2000);
});
  }


  function Foodprepared(){
    return new Promise((res)=>{
    setTimeout(() => {
        console.log("Food prepared by the Restaurent !!");
        res();
    },4000);
});
   }


  function DeleveryPickUp(){
    return new Promise((res)=>{
    setTimeout(() => {
        console.log("Food pickUp by the Delivery Boy !!");
        res();
    },2000);
});
  }


  function OrderDelivered(){
    return new Promise((res)=>{
    setTimeout(() => {
        console.log("food Delevered to you!!");
        res();
    },2000);
});
  }

  async function allSteps(){
 await OrderPlaced();
 await Foodprepared();
 await DeleveryPickUp();
 await OrderDelivered()
  }
  allSteps();

