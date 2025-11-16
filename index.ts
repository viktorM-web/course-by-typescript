let salary: number;
salary = 500;

interface UserData {
	isBirthdayData: boolean;
	ageData: number;
	userNameData: string;
};

const userData = 
	'{"isBirthdayData": true, "ageData": 40, "userNameData": "John"}';

const userObject: UserData = JSON.parse(userData);
console.log(userObject.isBirthdayData);

const isOkay = true;
let movement: boolean | string = false;

if (isOkay) {
	movement = 'moving'
}