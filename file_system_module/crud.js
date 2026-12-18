//crud=(operated by)->*syncronous,*asyncronous(in this we have->* call back based method,*promises based method)
import fs from 'fs'
fs.writeFileSync("notes.txt","Hello ")//creats the file if not exist and if does then it overwrite the file
const data =fs.readFileSync("notes.txt","utf8")//encoding method buffer data ko human readable form me convert kr deta hai->ues "utf8"
console.log("data:",data);
//update file
fs.appendFileSync("notes.txt","hello world")
//delete file
//fs.rmSync("notes.txt")