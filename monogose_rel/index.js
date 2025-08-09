const mongoose = require("mongoose");
const {Schema} = mongoose;
main()
.then( () => console.log("Connection Succesfull"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/onetofew');
}

const userSchema = new Schema(
    {
        title:String,
        address:[
            {
                _id:false,
                location:String,
                city:String
            }
        ]
    }
)

const User = mongoose.model("User",userSchema);
const addUsers = async() => {
    let user1 = new User({
        title:"Eco-Friendly Treehouse Retreat",
        address:[
            {
                location:"Costa Rica",
                city:"London"
            }
        ]
    })
    user1.address.push({location:"Modern Apartment in Tokyo",city:"Tokyo"});
    const result = await user1.save();
    console.log(result);
}
addUsers();