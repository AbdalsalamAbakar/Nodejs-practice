const fs = require('fs');

// fs.readFile('./nodejs1/files.txt',(err, data)=>{
// if(err){
//     console.log(err);
    
// }
//     console.log(data);

// })

// console.log('last line');

// fs.writeFile()
// if(fs.existsSync('./assets')){

// fs.mkdir('./assets', (err)=>{
//     if(err){
//         console.log(err);
//     }
   
//     else{
//     fs.rmdir('./assets', (err)=>{
//         if(err){
//             console.log(err);
            
//         }
//         console.log('folder deleted');
        
//     })
// }
    
// })
// }

if(fs.existsSync('./dox/deleteme.txt')){
    fs.unlink('./dox/deleteme.txt', (err)=>{
        if(err){
            console.log(err);
        }
        console.log('file deleted');
        
    })
}

