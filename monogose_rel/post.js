const mongoose = require("mongoose");
const {Schema} = mongoose;
main()
.then( () => console.log("Connection Succesfull"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/post');
}
const userSchema = Schema({
    name:String,
    email:String
})
const postSchema = Schema({
    content:String,
    like:Number,
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
    }
}) 
const User = mongoose.model("User",userSchema);
const Post = mongoose.model("Post",postSchema);

const addPost = async() => {

    let user1 = await User.findOne({name:"Rahul"});
    let post1 = new Post({
        content:"BY BY!!",
        like:30,
    })
    post1.user = user1;
    await user1.save();
    await post1.save();

    let result = await Post.find({});
    console.log(result);
}
addPost();
const showPost = async() => {
    let result = await Post.find({}).populate("user");
    console.log(result);
}
showPost();
const deletePost = async() => {
    await Post.findByIdAndDelete("688474f7146928973f55abba");
    await Post.findByIdAndDelete("688474f7146928973f55abbb");
}
// deletePost();