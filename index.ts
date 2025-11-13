let message: string | number | boolean = 5;
let messages: string[] | number[] = ['a', 'b'];

// function printMsg(msg: string | number): void {
// 	if (typeof msg === 'string') {
// 		console.log(msg);
// 	} else {
// 		console.log(msg.toExponential);
// 	}
// };

// function printMsg(msg: string | number | boolean): void {
// 	if (typeof msg === 'string' || typeof msg === 'number') {
// 		console.log(msg.toString);
// 	} else {
// 		console.log(msg.valueOf);
// 	}
// };

function printMsg(msg: string[] | number | boolean): void {
	if (Array.isArray(msg)) {
		msg.forEach(m=>console.log(m))
	} else if (typeof msg === 'number') {
		console.log(msg.toFixed());
	} else {
		console.log(msg);
	}
};

printMsg(4);
printMsg(["random message", "random message 2"]);

const printReadings = (a: number | string, b: number | boolean) => {
	if(a === b){
		console.log(a, b);
	}
};

const printReadings2 = (a: number[] | string): void => {
	console.log(a.slice(0, 3));
};

const checkReading = (reading: {system: number} | {user: number}): void => {
	if('system' in reading){
		console.log(reading.system);
	} else {
		console.log(reading.user);
	}
};

function logValue (x: string | Date) {
	if (x instanceof Date) {
		console.log(x.getDate());
	} else {
		console.log(x.trim());
	}
}