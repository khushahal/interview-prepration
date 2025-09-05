// You are writing a string utils library for customers. 

// Find the number of distinct characters in the input string:

// Examples:
// "aBaBbeCNnO" -> 8
// "aaaAAA" -> 2

//"aBaB@!~beCNnO", -> 6
// "aa!!!#aAAA" -> 1

// 4, "aBaBbeC" -> [ (a|2), (B|2), (b|1), (e|1) ]
// 3, "AAAaaaAAAdd" -> [ (A|6), (a|3), (d|2) ]

function distinctCharacters(str, properties = {}) {


    //TO Hanlde the existing system.
    let params = properties;
    if(typeof properties === 'boolean'){
        params = {
            isCaseSensitive: properties
        }
    }

    const {
        isCaseSensitive = true,
        shouldSupportAlphanumeric = true, topNUsedChars }  = params;

    let uniqueChars = new Map();
    // let uniqueChars = {}; //set 

    for(let i=0; i<str.length; i++){
        let chr = str[i];

        if(!isCaseSensitive){
            chr = chr.toLowerCase();
        }

        let shouldAdd = false;
        if(!shouldSupportAlphanumeric && chr.toLowerCase() >= 'a' && chr.toLowerCase() <='z') {
            shouldAdd = true;
        }

        //Rest properties check
    
        if(shouldAdd){
            let count =  (uniqueChars.has(chr) && uniqueChars?.get(chr)) || 0;
            uniqueChars.set(chr, ++count);
        }

      

        // if(!uniqueChars[chr]){
        //     uniqueChars[chr] = true; //imorove later for count
        // }
    }

//    return Object.keys(uniqueChars);


if(topNUsedChars) {
    
    let obj = [];
    for(let [key, value] of uniqueChars){
        if(value >= topNUsedChars){
            obj.push({
                    key,
                    value
            })
        }
    }
    
    return obj.sort((a,b)=> (b.value - a.value)); // log N
}

return uniqueChars;
}



// console.log('distinct chars ', distinctCharacters('aBaBbeCNnO'));
console.log('distinct chars ', distinctCharacters('AAAaaaAAAddDDDDDDDDDDDDD', {isCaseSensitive: true, shouldSupportAlphanumeric: false,
    topNUsedChars: 3
}));