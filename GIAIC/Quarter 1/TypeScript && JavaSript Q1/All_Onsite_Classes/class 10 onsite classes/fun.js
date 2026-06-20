// Basic syntax 
// function functionName(param1, param2) {
// function body
//}
var myFriends = ["Ali", "afzal", "rida", "huzaifa"];
var unFriends = [];
// function declaration with parameters
function addFriend(name) {
    //push name to  array
    myFriends.push("usman");
}
addFriend("usman");
addFriend("sunny");
console.log("------------------------------------");
//function with return type
function removeFriends(name) {
    //Remove name from array
    var myNewFriends = [];
    for (var _i = 0, myFriends_1 = myFriends; _i < myFriends_1.length; _i++) {
        var friend = myFriends_1[_i];
        if (friend !== name) {
            myNewFriends.push(friend);
        }
        var myFriends_2 = myNewFriends;
    }
    return name;
}
var removeFriend = removeFriends("Ali");
unFriends.push(removeFriend);
console.log("myFriend", myFriends);
console.log("unFriends", unFriends);
