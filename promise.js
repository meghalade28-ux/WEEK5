let p = new promise((resolve, reject) => {
resolve("Success");
});


function foodOrder(){
    return new promise((resolve, reject) => {
        settmeout(() =>{
            let isOrderDElivered = false;
            if (isOrderDelivered){
                resolve("Order Delivered !");
    }else{
        reject("Out of stock");
    }
     },6000);
    })
   }
  foodOrder()
   .then((r)=>{
    console.log(r)
   })
   .catch((r)=>{
    console.log(r);
   })



//promise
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

  OrderPlaced()
 .then(() => OrderPlaced())
 .then(() => Foodprepared())
 .then(() => DeleveryPickUp())
 .then(() => OrderDelivered());



 //function userinfo
 function userInfo(){
    setTimeout(() =>  {
console.log("Order placed successfully !!");
    callback();
  },1000);
}


  function userInfo(){
    setTimeout(() => {
        console.log("Order Accepted by the Restaurent !!");
        callback();
    },2000);
  }


  function userInfo(){
    setTimeout(() => {
        console.log("Food prepared by the Restaurent !!");
        callback();
    },4000);
  }


  function userInfo(){
    setTimeout(() => {
        console.log("Food pickUp by the Delivery Boy !!");
        callback();
    },2000);
  }


  function userInfo(){
    setTimeout(() => {
        console.log("food Delevered to you!!");
        callback();
    },2000);
  }

  //userinfo function 
 OrderPlaced
 OrderAccepted
 Foodprepared
 DeleveryPickUp
 OrderDelivered

                