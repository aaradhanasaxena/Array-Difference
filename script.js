function arrayDiff(arr1, arr2) {
let unionArr=[...new Set([...arr1, ...arr2])]
let set1Arr=new Set(arr1);
let set2Arr=new Set(arr2);
let intersectArr=Array.from(set1Arr.intersection(set2Arr));
let result= unionArr.filter(x=>!intersectArr.includes(x))
 return result.sort()
}
