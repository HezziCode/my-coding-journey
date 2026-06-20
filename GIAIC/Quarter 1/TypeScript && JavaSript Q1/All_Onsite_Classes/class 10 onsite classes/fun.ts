// Basic syntax 
// function functionName(param1, param2) {
// function body
//}

let myFriends: string[] = ["Ali","afzal","rida","huzaifa"];
const unFriends:string[]=[];

// function declaration with parameters
   function addFriend(name: string): void {
      //push name to  array
      myFriends.push("usman");

   }

addFriend("usman");
addFriend("sunny");
 


console.log("------------------------------------");


//function with return type

function removeFriends (name: string): string {
   //Remove name from array
  let myNewFriends:String[] = [];

  for (const friend of myFriends) {
   if (friend !== name) {
      myNewFriends.push(friend);
   } 
   let myFriends = myNewFriends;
} 
return name;
}

 const removeFriend = removeFriends ("Ali");
 unFriends.push(removeFriend);

 console.log("myFriend", myFriends);
 console.log("unFriends",unFriends);
