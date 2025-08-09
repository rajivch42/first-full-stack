const mongoose = require("mongoose");
const {Schema} = mongoose;
main()
.then( () => console.log("Connection Succesfull"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/order');
}
const orderSchema = new Schema(
    {
        name:String,
        price:Number
    }
);
const customerSchema = new Schema(
    {
        name:String,
        orders:[
            {
                type:Schema.Types.ObjectId,
                ref:"Order",
            }
        ]
    }
)
// customerSchema.post("findOneAndDelete", async() => {
//     console.log("POST MIDDLEWARE");
// });
customerSchema.post("findOneAndDelete", async(customer) => {
    if(customer.orders.length){
        let res = await Order.deleteMany({_id : {$in :customer.orders}});
        console.log(res);
    }
});
const Order = mongoose.model("Order",orderSchema);
const Customer = mongoose.model("Customer",customerSchema);

const addOrders = async() => {
    let cust1 = new Customer({
        name:"Rahul", 
    });
    let res1 = await Order.findOne({name:"Chips"});
    let res2 = await Order.findOne({name:"Samosa"});
    cust1.orders.push(res1);
    cust1.orders.push(res2);
    let result = await cust1.save();
    console.log(result);
}
// addOrders();

const getCustomer = async() => {
    let result = await Customer.find({}).populate("orders");
    console.log(result[0]);
}
// getCustomer();

const addOrder = async() => {
    let order1 = await Order.findOne({name:"Pizza"});
    let customer1 = new Customer({
        name:"Nikhil",
    })
    customer1.orders.push(order1);
    await order1.save();
    await customer1.save();
    console.log("Added");
}
// addOrder();
const deleteCustomer = async() => {
    let result = await Customer.findByIdAndDelete("6884647bd90e31ab77ccdbeb");
    console.log(result);
}
deleteCustomer();
// const addOrders = async() => {
//     let res = await Order.insertMany(
//     [
//         {name:"Samosa",price:12},
//         {name:"Chips",price:20},
//         {name:"Chocalate",price:40},
//     ]  
//     )
//     console.log(res);
// }
// addOrders();