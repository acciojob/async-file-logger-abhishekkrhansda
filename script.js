//your JS code here. If required.
const fileNames = [
  "file1.txt",
  "file2.txt",
  "file3.txt",
  "file4.txt",
  "file5.txt",
];

// do not change the code above
// add your code hereAsync File Logger

async function readFiles (){

	for(let i=0;i<fileNames.length;i++){

		let response = await fetch(fileNames[i]);
		let data = await response.text();

		console.log(`file ${i+1} : ${data}`)
	}
}