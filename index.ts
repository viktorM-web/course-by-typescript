const isBirthdayData:boolean = true;
const ageData: number = 40;
const userNameData: string = 'John';

const createError = (msg: string): never => {
	throw new Error(msg);
};

const  logBrthMsg = (isBirthday: boolean, userName: string, age: number): string =>{
	if(isBirthday){
		return `Congrats ${userName}, age ${age + 1}`;
	}
	return createError("Error");
}

console.log(logBrthMsg(isBirthdayData, userNameData, ageData));
