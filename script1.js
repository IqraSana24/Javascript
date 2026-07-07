export const addNumbers = (...numbers) => {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
};
//write a js code to access one file function in different file and that function should be arrow function with parameters as rest operator.