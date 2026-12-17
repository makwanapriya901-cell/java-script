let arr = [10, 25, 45, 30, 50, 40];

let largest = Infinity;
let swcondLargest = -Infinity;

for (let i = 0; i < arr.length; i++)
{
    if (arr[i] > largest){
        secondLargest = largest;
        largest = arr[i];
    }
    else if (arr[i] > secondLargest && arr[i] < largest) {
        secondLargest = arr[i];
    }
}

if(secondLargest === -Infinity) {
    console.log("second largest number does not exits.");
}else {
    console.log("second largest number is:", secondLargest);
}