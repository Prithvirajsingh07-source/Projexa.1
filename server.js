const express = require("express");
const multer = require("multer");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

const skills = [
"python","java","javascript","html","css",
"react","node","sql","ai","machine learning",
"data analysis","deep learning",
"communication","teamwork","project"
];


// LOGIN
app.post("/login",(req,res)=>{

const {email,password} = req.body;

const db = JSON.parse(fs.readFileSync("database.json"));

const user = db.users.find(
u => u.email === email && u.password === password
);

if(user){
res.json({status:"success"});
}else{
res.json({status:"fail"});
}

});


// SIGNUP
app.post("/signup",(req,res)=>{

const db = JSON.parse(fs.readFileSync("database.json"));

db.users.push(req.body);

fs.writeFileSync("database.json",JSON.stringify(db));

res.json({status:"created"});

});


// RESUME ANALYSIS
app.post("/analyze", upload.array("resumes"), (req,res)=>{

const jd = req.body.jd.toLowerCase();

let candidates = [];

req.files.forEach(file=>{

const text = fs.readFileSync(file.path,"utf8").toLowerCase();

let matched = [];

skills.forEach(skill=>{
if(text.includes(skill) && jd.includes(skill)){
matched.push(skill);
}
});

let score = Math.round((matched.length / skills.length) * 100);

candidates.push({
name:file.originalname,
score,
skills:matched
});

fs.unlinkSync(file.path);

});

candidates.sort((a,b)=> b.score-a.score);

res.json(candidates);

});

app.listen(5000,()=>console.log("Server running"));