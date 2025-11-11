const userData = {
	isBirthdayData: true,
	ageData: 40,
	userNameData: 'John',
	message: {
		error: 'ERROR'
	}
}

const userDataTuple: [boolean, number, string] = [true, 40, 'John'];
// const userDataTuple2: [boolean, number, string] = [true, 40, 'John', 'Alex','anna']; ошибка
const userDataTuple2: [boolean, number, ...string[]] = [true, 40, 'John', 'Alex','anna'];
// const userDataTuple2: [...boolean[], number, ...string[]] = [true, 40, 'John', 'Alex','anna']; ошибка
const userDataTuple3: [...boolean[], number, string] = [true, false, 40, 'John'];

// userDataTuple[0]=4; ошибка типа данных

// userDataTuple[3]; ошибка
// userDataTuple.push(50);
// userDataTuple[3]; ошибка

const res: string[] = userDataTuple.map((t)=>`${t} - done`);

const [brth, age, userName] = userDataTuple;