let employees = [
    {id:101, name:"rahul", salary:25000, experience:1},
    {id:102, name:"priya", salary:45000, experience:3},
    {id:103, name:"kiran", salary:30000, experience:2},
    {id:104, name:"sneha", salary:60000, experience:5},
    {id:105, name:"arjun", salary:20000, experience:1}
];

// const find=employees.some((employee)=>{
//     return employee.salary>50000;
// }
// )
// console.log(find);

// res=[]
// const fil=employees.filter((employee)=>
// {
//     if (employee.salary>25000)
//         res.push(employee);
// });
// console.log(res);


// const findEmployee = employees.reduce((accumul,employee)=>
// {
//     if(employee.salary>accumul.salary)
//         return employee;
//     return accumul;
// });
// console.log(findEmployee);


// const newEmployee=employees.map((employee)=>
// {
//     return {
//         id:employee.id,
//         name:employee.name,
//         salary:employee.salary,
//         experience:employee.experience,
//         annualsal:12*employee.salary,
//         bonus:employee.salary*0.1
//     };
// });
// console.log(newEmployee);


const index=employees.findIndex((employee)=>
{
    return employee.experience==1;
});
console.log(index);

// const index1=employees.findLastIndex((employee)=>
// {
//     return employee.experience==1;
// });
// console.log(index1);

res=[];
const f=employees.forEach((employee)=>
{
    if(employee.experience>2){
        res.push(
            {
                name:employee.name,
                salary:employee.salary
            }
        )
    }
});
console.log(res);
