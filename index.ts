type ValidAmount = "empty" | number;

interface IClothesWarehous {
	jackets: ValidAmount;
	hats: ValidAmount;
	socks: ValidAmount;
	pants: ValidAmount;
};

interface IStationaryWarehous {
	scissors: ValidAmount;
	paper: 'empty' | boolean;
};

interface IAppliancesWarehous {
	dishwashers: ValidAmount;
	cookers: ValidAmount;
	mixers: ValidAmount;
};

interface ITotalWarehous extends IClothesWarehous, IStationaryWarehous, IAppliancesWarehous {
	deficit: boolean;
	date: Date;
};

const totalData : ITotalWarehous = {
	jackets:5,
	hats:'empty',
	socks:'empty',
	pants:15,
	scissors:15,
	paper:true,
	dishwashers:3,
	cookers:'empty',
	mixers:14,
	deficit: true,
	date: new Date(2025,11,11)
};

function printReport(data: ITotalWarehous): string{
	const resultRow = Object.entries(data)
    				.filter(([key, value]) => value === 'empty')
    				.reduce((rest, [key, value],) => `${rest} ${key},`, '');
	if(resultRow.trim().length){
		return `We need this item: ${resultRow.slice(0,-1)}`;
	}else{
		return 'Everything fine';
	}
};

console.log(printReport(totalData));