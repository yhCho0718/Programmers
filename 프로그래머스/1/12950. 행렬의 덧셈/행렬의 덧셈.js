function solution(arr1, arr2) {
    let answer = [];

    for (let i = 0; i < arr1.length; i++) {
        let array = [];
        for (let j = 0; j < arr1[i].length; j++) {
            array.push(arr1[i][j] + arr2[i][j])
            // console.log("arr1", arr1[i][j])
            // console.log("arr2", arr2[i][j])
            // console.log("arr1 + arr2", arr1[i][j] + arr2[i][j])
            // console.log(array)
        }
        answer.push(array)
    }
    
    
    return answer;
}