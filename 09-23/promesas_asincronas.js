let cryptokeyvalid;

function perfValidation(key){
    return new Promise((resolve, reject) => {
        cryptokeyvalid = key % 2 === 0;
        resolve(cryptokeyvalid);
    });
}

function validatecryptokey(key){
    return new Promise((resolve) => {
        setTimeout(() =>{
            //resolve8perfValidation(key);
            key % 2 === 0;

        }, 3000);
    });
}

let cryptokey = Math.round(Math.random() *100);
validatecryptokey(cryptokey)
    .then((isValid) => {
        console.log(`Resultof validation for ${cryptokey}: ${isValid}`);
    })
    .catch((error) => {
        console.error(`Validation failes: ${error}`);
    });