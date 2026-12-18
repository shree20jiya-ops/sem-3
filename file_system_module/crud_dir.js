import fs from 'fs'
// fs.mkdir("./myfolder",(err)=>{
//     if(err){
//         console.log(err);
//     return
// }
// })

fs.readdir("./myFolder",{encoding:"utf8"},(err,data)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Data:",data);
})
