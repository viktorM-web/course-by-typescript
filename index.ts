let msg: 'Hello' = 'Hello';

msg='Hello';

const port3000: number = 3000;
const port3001: number = 3001;

type Config = {protocol: 'http' | 'https'; port: 3000 | 3001};
type Role = {
	role: string;
};

type ConfigWithRole = Config & Role;

const serverConfig: ConfigWithRole = {
	protocol: 'https',
	port: 3001,
	role: 'admin'
}

const backupConfig: Config = {
	protocol:'https',
	port: 3000
}

type StartFunction = (protocol: 'http' | 'https', port: 3000 | 3001) => string;

const startServer: StartFunction = (
	protocol: 'http' | 'https',
	port: 3000 | 3001
) : 'Server started' | 'Server not started' => {
	if(port === port3000 || port === port3001){
		console.log(`Server started on ${protocol}://server:${port}`);
		return 'Server started';
	} else {
		console.error("Invalid port");
		return 'Server not started';
	}
};

startServer(serverConfig.protocol, serverConfig.port);

type AnimationTimingFunction = 'ease' | 'ease-out' | 'ease-in';
type AnimationID = string | number;

function createAnimation(
	id: AnimationID, 
	animationName: string, 
	timingFunc: AnimationTimingFunction = 'ease',
	duration: number,
	iterCount: 'infinite' | number
): void {
	// const elem = document.querySelector(`#${id}`) as HTMLElement;
	// if (elem){
		console.log(`${animationName} ${timingFunc} ${duration} ${iterCount}`);
		// elem.style.animation =`${animationName} ${timingFunc} ${duration} ${iterCount}`;
	// }
};

createAnimation('id', 'fade', 'ease-in', 5, 'infinite');