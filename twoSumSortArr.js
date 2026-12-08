/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    let number = []
    for(let i =0; i<numbers.length; i++){
        for(let j = i+1; j<numbers.length; j++){
            if(numbers[i] + numbers[j] == target){
            number.push(i+1, j+1);
        }
        }
    }
    return number
};