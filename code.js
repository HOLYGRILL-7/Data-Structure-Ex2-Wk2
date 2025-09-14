// Time Complexity - O(1)
function addUp(num) {
	let total = num * (num + 1) /2;
	return total;
}


// Time Complexity - O(1)
const addToSeries = (a, b, c) => {
  let total = a + b + c ;
   return total;
}


// Time Complexity - O(1)
const findRange = (a, b, c) => {
  let maxThirdSideRange = (a + b) - 1;
  return maxThirdSideRange;
}

//Time Complexity - O(n + m) where n= arr1 and m= arr2
function canNest(arr1, arr2) {
	const min1 = Math.min(...arr1);
	const max1 = Math.max(...arr1);
	const min2 = Math.min(...arr2);
	const max2 = Math.max(...arr2);
	return min1 > min2 && max1 < max2 ? "true" : "false"
}

//Time Complexity - O(1)
function lessThanOrEqualToZero(num) {
	return num <= 0 ;
}
lessThanOrEqualToZero(5);