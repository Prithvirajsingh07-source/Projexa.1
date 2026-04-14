let lastData = [];

async function analyze(){

const jd = document.getElementById("jd").value;
const files = document.getElementById("resumes").files;

const formData = new FormData();
formData.append("jd",jd);

for(let i=0;i<files.length;i++){
formData.append("resumes",files[i]);
}

const res = await fetch("/analyze",{
method:"POST",
body:formData
});

const data = await res.json();
lastData = data;

const table = document.getElementById("table");
table.innerHTML="";

data.forEach((c,i)=>{

table.innerHTML += `
<tr>
<td>#${i+1}</td>
<td>${c.name}</td>
<td>${c.score}%</td>
<td>${c.skills.join(",")}</td>
</tr>
`;

});

}


// download csv
function downloadCSV(){

let csv = "Rank,Name,Score,Skills\n";

lastData.forEach((c,i)=>{
csv += `${i+1},${c.name},${c.score},"${c.skills.join(",")}"\n`;
});

const blob = new Blob([csv]);
const a = document.createElement("a");

a.href = URL.createObjectURL(blob);
a.download = "ranking.csv";
a.click();

}