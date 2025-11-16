const serverConfig = {
	protocol: 'http',
	port: 3000,
	role: 'admin'
};

const backupConfig = {
	protocol:'https',
	port: 3000
};

interface BasicConfig {
	protocol: string;
	port: number;
}

const startNewServer = (config: BasicConfig) : 'Server started' => {
		console.log(`Server started on ${config.protocol}://server:${config.port}`);
		return 'Server started';

};

startNewServer(serverConfig);
startNewServer(backupConfig);