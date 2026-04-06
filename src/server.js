// import cluster from 'node:cluster';
// import os from 'node:os';

import express from 'express';

const app = express();

const PORT = 3000;

const delay = (duration) => {
	const startTime = Date.now();
	while (Date.now() - startTime < duration) {
		//Event loop blocking
	}
};

app.get('/', (req, res) => {
	res.send(`Hello Omojide: ${process.pid}`);
});

app.get('/timer', (req, res) => {
	delay(4000);
	res.send(`Testing zero down-time ${process.pid}`);
});

console.log(`Worker cluster is running`);
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:3000 : ${process.pid}`);
});

// cluster.schedulingPolicy = cluster.SCHED_RR;

// if (cluster.isPrimary) {
// 	console.log(`isPrimary clusster is running`);
// 	const numCPUs = os.availableParallelism();
// 	for (let i = 0; i < numCPUs; i++) {
// 		cluster.fork();
// 	}
// } else {
// 	console.log(`Worker cluster is running`);

// 	app.listen(PORT, () => {
// 		console.log(`Server running on http://localhost:3000 : ${process.pid}`);
// 	});
// }
