let dishlist=document.getElementById("dishlist");

// let dish={
//     "id": 21,
//     "name": "Cupcake",
//     "price": 2.99,
//     "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/6b5827bcc1604084bbbe570bbae472fe.png"
// }
window.addEventListener("DOMContentLoaded",() => {
    getMenu();
    // console.log("content loaded!!")
})
function getMenu(){
    fetch("./menu.json")
        .then(response => response.json())
        .then(data => {
            // console.log(data);
            // render(data);
             data.forEach((data,id) => {
                // dishlist.innerHTML += `<h1>gotcha!!</h1>`;
            dishlist.innerHTML += `<div class="dishes">
                <img src="${data.imgSrc}" alt="dish image" width="100%" height="70%" class="dishimg" />
                <div class="bottom">
                <div class="details">
                <h3>${data.name}  </h6>
                <p>$${data.price}/-</p>
                </div>
                <div class="add">
                <h1>+</h1>
                </div>
                </div>
                </div>`;
       
    });
        });

}
function takeOrder(){
    const burger=["cheese burger","chicken burger","veg burger","swiss burger","hamburger"];
    return new Promise(resolve => setTimeout(() =>{
        const shuffle=[...burger].sort(()=> Math.random()-0.5);
         resolve({ burger: shuffle.slice(0,3)});}, 2500));
}

    function orderPrep(order) {
       return  new Promise(resolve => setTimeout(() => resolve({ ...order,orderStatus: true, paid: false }), 1500));
    }

    function  payOrder(preparedOrder){ 
        return new Promise(resolve => setTimeout(() => resolve({...preparedOrder, orderStatus: true, paid: true }), 1000));
    }

function thankyouFnc(paid){
    if(paid){
        alert("Thankyou for eating with us today!")
    }
}

async function restaurantFlow() {
    try{
        const order= await takeOrder();
        console.log("order taken");
        const preparedOrder= await orderPrep(order);
        console.log("order prepared");
        const paidOrder= await payOrder(preparedOrder);
        console.log("payment done");
        thankyouFnc(paidOrder.paid);
    }
    catch(error){
        console.error("maintenence due to: " , error);
    };
    
}

restaurantFlow();