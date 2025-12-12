const path = require('path');

function x(name) {
  console.log({
    File: name ,
    Dir: path.dirname(name)
  });
}
x("/home/user/project/index.js");




const path = require('path');

function x(name) {
  console.log({
   NameOnly:path.basename(name)
  });
}
x("/user/file/report.pdf")



const path = require("path");

function x(obj) {
  return path.join(obj.dir, obj.name +obj.ext);

  }
  console.log(x( { dir: "/folder", name: "app", ext: ".js"}))

    

const path = require('path');

function x(name) {
  console.log({
   ExtOnly:path.extname(name)
  });
}
x(" /docs/readme.md")

const path = require('path');

function x(filePath) {
  const parses = path.parse(filePath);
  return { Name: parses.name, Ext: parses.ext };
}

console.log(x("/home/app/main.js"));


const path = require("path")

function x(myPath) {
console.log(path.isAbsolute(myPath));    
}
x("E:/home/user/file.txt")


const path = require("path");

function x(...segments) {
  return path.join(...segments);
}

console.log(x("src", "components", "App.js"));



const path = require("path")

console.log("/home/user/project/src/index.js");


function x(relativ) {
    return path.resolve(relativ)
}
console.log(x('./src/index.js'));




const path = require("path");
 
function x(p1,p2) {
  return path.join(p1,p2);

}
console.log(x('/folder1 ', 'folder2/file.txt'));

 


const fs = require('fs').promises;
const path = require('path');

async function deleteFileAsync(filePath) {
    await fs.unlink(filePath);
    return `The ${path.basename(filePath)} is deleted.`;
}

deleteFileAsync('/path/to/file.txt')
    .then(result => console.log(result))
    .catch(() => console.log('Error: The file.txt is deleted.'));


const fs = require('fs');

function x(folderPath) {
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
}

console.log(x("./myFolder"));  







const { EventEmitter } = require('events');
const event = new EventEmitter();

event.on('start', (msg) => {
    console.log(msg);
});

event.emit('start',"Welcome event triggered!");
    








const {EventEmitter} = require("events");

const events = new EventEmitter();
function login(username) {
    events.emit('login',username);
}
events.on("login",(username)=>{
    console.log(`User logged in: ${username}`);
    
})
login ('Ahmed')












const fs = require("fs");

function x(filePath) {
      fs.readFileSync(filePath, "utf8");
    console.log(` the file content => “This is a note.”`);

}

x( "./notes.txt" );












const fs = require("fs");

function x(path, content) {
    fs.writeFile(path, content, "utf8", (err) => {
         if (err) {
             console.log("Error writing file:", err);
         } else {
             console.log("File saved successfully");
         }
     });
 }

 x("async.txt", "Async save");









 const fs = require("fs");

 function x(path) {
     if (!fs.existsSync(path)) {
         fs.mkdirSync(path);
         return true;
     } else {
         return false;
     }
 }
 const result = x("./notes")
 console.log(result)









const os = require("os");

function x() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(x());
