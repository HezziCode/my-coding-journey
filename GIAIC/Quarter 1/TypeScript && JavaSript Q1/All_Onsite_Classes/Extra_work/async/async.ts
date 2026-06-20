//  parameters for creating
//  arguments for accepting

let sirZiaPromise = function () {
    let hello = new Promise(
        function (res, rej) {
            const ahsanIsAGoodPerson = true;
            if (ahsanIsAGoodPerson) {
                res("ahsan is a good person");
            }else {
                rej("ahsan is not a good person");
            }
        }
    )
}

