/* 🚀 **Day 35 of coding Challenge: ** 🚀
*Question 40:* Album: Create objects for music albums.*/

function CreateAlbum (artist_name: string, albums_title: string, famous_song?: string) {
    let album: {artist: string, title: string, FamousSongs?: string} = {
        artist: artist_name,
        title: albums_title,
    };
    if (famous_song !== undefined) {
        album.FamousSongs = famous_song;
    };

    return album;
}

let Aur = CreateAlbum('Usama && Ahad', 'Aur', 'Tu Hai Kahan',)

let Talwiinder = CreateAlbum('Hasan Raheem', 'Talwiinder', 'Wishes')

console.log(Aur);
console.log(Talwiinder);


// Question 41:* Magicians: Display magician names from an array.

// *Explain & TIP:* Passing arrays to functions allows for the manipulation or display of their contents in a centralized manner. This is useful for handling lists of data.

function show_Magicians(magicians: string[]): void {
    magicians.forEach(name => console.log(name));
}

let magicians_name  = ['Peter Pan', 'Harry Poter', 'Superman'];

show_Magicians(magicians_name) 


























