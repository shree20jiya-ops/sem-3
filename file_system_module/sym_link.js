import fs from 'fs'
// fs.symlink("notes.txt","link.txt",(err)=>{
//     if(err){
//         console.log(err);
//         return
//     }
//     console.log("symbolic link created");
// })

//fs.stat("")//target file ko represent krta hai
// fs.lstat("link.txt",(err,stats)=>{//lstat ka use hm link.txt file ke liyea krte hai
//     if(err){
//         console.log(err);
//         return
//     }
//     console.log(stats.isSymbolicLink());
// })

// fs.rename("log.txt","new_log.txt",(err)=>{
//     if(err){
//         console.log(err);
//         return
//     }
//     console.log("file renamed")
// })

// fs.truncate("log.txt",(err)=>{
//     if(err)
//         console.log("file")
// })
fs.unlink("log.txt",(err)=>{//file delete krne ke liyea
    if(err){
        console.log(err);
    return
}
console.log("file deleted");
}
)

