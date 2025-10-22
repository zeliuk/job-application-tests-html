const staticServer = require("static-server");

const server = new staticServer({
	rootPath: "./",
	port: 3000,
	host: "0.0.0.0",
	open: false
});

server.start(function(){
	console.log("\nserver started on http://localhost:" + server.port + "\n\n");
});
