interface User {
	login:string;
	password:string;
	age:number;
	addr?:string;
	perents?:{
		mother?: string;
		father?: string;
	}
};

const user: User = {
	login: "first!",
	password: "qwerty",
	age:30
};

const dbName = '12345';

function sendUserData(obj: User, db?:string): void {
	console.log(obj.perents?.father?.toLocaleLowerCase(), db?.toLocaleLowerCase());
}