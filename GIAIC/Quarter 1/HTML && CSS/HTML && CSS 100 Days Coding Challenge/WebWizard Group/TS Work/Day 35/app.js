// Question 41:* Magicians: Display magician names from an array.
// *Explain & TIP:* Passing arrays to functions allows for the manipulation or display of their contents in a centralized manner. This is useful for handling lists of data.
function show_Magicians(magicians) {
    magicians.forEach(function (name) { return console.log(name); });
}
var magicians_name = ['Peter Pan', 'Harry Poter', 'Superman'];
show_Magicians(magicians_name);
