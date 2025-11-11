const isBirthdayData:boolean = true;
const ageData: number = 40;
const userNameData: string = 'John';

const userData = {
	isBirthdayData: true,
	ageData: 40,
	userNameData: 'John',
	message: {
		error: 'ERROR'
	}
}

const createError = (msg: string): never => {
	throw new Error(msg);
};

// const  logBrthMsg = (data : {
// 	isBirthdayData: boolean,
// 	ageData: number,
// 	userNameData: string
// }): string =>{
// 	if(data.isBirthdayData){
// 		return `Congrats ${data.userNameData}, age ${data.ageData + 1}`;
// 	}
// 	return createError("Error");
// }

const  logBrthMsg = ({
	isBirthdayData, 
	ageData,
	userNameData,
	message: {error}
} : {
	isBirthdayData: boolean,
	ageData: number,
	userNameData: string,
	message : 
		{error: string}
}): string =>{
	if(isBirthdayData){
		return `Congrats ${userNameData}, age ${ageData + 1}`;
	}
	return createError(error);
}

console.log(logBrthMsg(userData));