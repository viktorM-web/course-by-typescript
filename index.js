var msg = 'Hello';
msg = 'Hello';
var port3000 = 3000;
var port3001 = 3001;
var serverConfig = {
    protocol: 'https',
    port: 3001,
    role: 'admin'
};
var backupConfig = {
    protocol: 'https',
    port: 3000
};
var startServer = function (protocol, port) {
    if (port === port3000 || port === port3001) {
        console.log("Server started on ".concat(protocol, "://server:").concat(port));
        return 'Server started';
    }
    else {
        console.error("Invalid port");
        return 'Server not started';
    }
};
startServer(serverConfig.protocol, serverConfig.port);
function createAnimation(id, animationName, timingFunc, duration, iterCount) {
    if (timingFunc === void 0) { timingFunc = 'ease'; }
    // const elem = document.querySelector(`#${id}`) as HTMLElement;
    // if (elem){
    console.log("".concat(animationName, " ").concat(timingFunc, " ").concat(duration, " ").concat(iterCount));
    // elem.style.animation =`${animationName} ${timingFunc} ${duration} ${iterCount}`;
    // }
}
;
createAnimation('id', 'fade', 'ease-in', 5, 'infinite');
