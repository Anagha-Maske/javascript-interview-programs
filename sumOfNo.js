function sumOfNo (array){
    let sum=0;
    for (let n of array)
    {
        sum+=n;
    }
    return sum;
}
console.log(`sum of array numbers is ${sumOfNo([1,2,3,4,5])}`);