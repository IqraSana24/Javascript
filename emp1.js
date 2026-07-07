
export const emp = {
    empId: 101,
    empName: "Iqra",
    department: "AI & ML",
    salary: 50000,
    city: "Hyderabad"
};
export const findLargest = (...num) => {
    let large = num[0];
    for (let i = 1; i < num.length; i++) {
        if (num[i] > large) {
            large = num[i];
        }
    }
    return large;
};