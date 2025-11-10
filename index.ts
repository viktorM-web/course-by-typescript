// let userName: string = 'Ivan';

// userName.isInteger();
// userName = 'dfsdf ';

//'', "", `` - string
//10, 0.5, 0.0001, -50, 4e10 - number
//true, false - boolean

const isBirthdayData:boolean = true;
const ageData: number = 40;
const userNameData: string = 'John';

const  logBrthMsg = (isBirthday: boolean, userName: string, age: number): string =>{
	if(isBirthday){
		return `Congrats ${userName}, age ${age + 1}`;
	}
	return "Error";
}

console.log(logBrthMsg(isBirthdayData, userNameData, ageData));