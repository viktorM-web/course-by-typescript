const port3000: number = 3000;
const port3001: number = 3001;

// type Config = {protocol: 'http' | 'https'; port: 3000 | 3001};

interface Config {
	protocol: 'http' | 'https';
	port: 3000 | 3001;
	log: (msg:string) => void;
}
// type Role = {
// 	role: string;
// };

interface Role{
	role: string;
}

// type ConfigWithRole = Config & Role;

interface ConfigWithRole extends Config, Role {
	// test:string;
}

const serverConfig: ConfigWithRole = {
	protocol: 'https',
	port: 3001,
	role: 'admin',
	log: (msg:string) : void => console.log(msg)
	// test:'test'
}

// const backupConfig: Config = {
// 	protocol:'https',
// 	port: 3000
// }

type StartFunction = (protocol: 'http' | 'https', port: 3000 | 3001, log: (msg:string)=>void) => string;

const startServer: StartFunction = (
	protocol: 'http' | 'https',
	port: 3000 | 3001,
	log: (msg:string)=>void
) : 'Server started' | 'Server not started' => {
	if(port === port3000 || port === port3001){
		log(`Server started on ${protocol}://server:${port}`);
		return 'Server started';
	} else {
		console.error("Invalid port");
		return 'Server not started';
	}
};

startServer(serverConfig.protocol, serverConfig.port, serverConfig.log);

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

interface Style {
	[key:string]: string
}

const style: Style = {
	position: 'absolute',
	top: '20px',
	left: '50px'
	// right: 3 not correct type
}