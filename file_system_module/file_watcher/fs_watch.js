const fs=require ('fs')
// fs.watch("info.txt",(eventType,filename)=>{
//     console.log("Event Type:",eventType);
//     console.log("Filename:",filename);
// })

fs.watchfile("info.txt",(curr,prev)=>{//fs.watch function use krta hai operating system me ke file  system module ka;isme hm operating system se working krate hai
    console.log("curr:",curr);
    console.log("prev:",prev);
})

// fs.createReadStream
// fs.createWriteStream;Event