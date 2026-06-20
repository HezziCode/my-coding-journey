// Understanding callbacks
// A callback is a function that is passed as an argument to another function and are called after the completion of the function

function cookpulao(callback:()=> void) {
    console.log("Preparing pulao....");

    setTimeout(()=> {
        console.log("Pulao is ready!");
        callback();
    }, 2000); 
}

function packBags_1 (){
    console.log("Packing stuff like drinks, snacks, and water bottles etc...");

    setTimeout(() => {
       console.log("Bags are packed!");
    },1500);
}

cookpulao(packBags_1);