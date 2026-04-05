function OrderPlaced(callback){
    setTimeout(() =>  {
console.log("Order placed successfully !!");
    callback();
  },1000);
}


  function OrderAccepted(callback){
    setTimeout(() => {
        console.log("Order Accepted by the Restaurent !!");
        callback();
    },2000);
  }


  function Foodprepared(callback){
    setTimeout(() => {
        console.log("Food prepared by the Restaurent !!");
        callback();
    },4000);
  }


  function DeleveryPickUp(callback){
    setTimeout(() => {
        console.log("Food pickUp by the Delivery Boy !!");
        callback();
    },2000);
  }


  function OrderDelivered(callback){
    setTimeout(() => {
        console.log("food Delevered to you!!");
        callback();
    },2000);
  }

  //callback hell
  OrderPlaced(() =>{
    OrderAccepted(() =>{
        Foodprepared(() =>{
            DeleveryPickUp(() =>{
                OrderDelivered(() =>{

                })
            })
        })
    })
  })


function userInfo(callback){
setTimeout(() => {
    console.log("User Psst");
callback();
}
,1000)}