/*
Array reverse pollfill.

reverse the array and It will change in the existing system.

*/



Array.prototype.myReverse = function (){
    const arr = this;

    for(let i=0; i<(arr.length-1)/2;i++){
        let temp = arr[i];
        const end = (arr.length-1) - i;
        arr[i] = arr[end];
        arr[end] = temp;
    }
    return arr;
}




console.log(" call the reverse of array ", [1,2,3, 4, 5, 6, 7].myReverse());