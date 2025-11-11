let message: string | number | boolean = 5;
message="fssdsd";
message=true;

let messages: string[] | number[] = ['a', 'b'];
// let messages: string[] | number[] = ['a', 'b', 5]; ошибка

function printMsg(msg: string | number): void {
	console.log(msg);
	// console.log(msg.toLowerCase()); ошибка нет токого метода у number
}

printMsg(4);
printMsg("dfsdfsdf");