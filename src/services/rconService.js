const http = require('http');
const { io } = require('socket.io-client');

class RconService {
    constructor() {
        this.config = {
            host: process.env.RCON_HOST || '127.0.0.1',
            txAdminPort: process.env.TXADMIN_PORT || 40120
        };
        this.authCookie = null;
        this.csrfToken = null;
        this.socket = null;
    }

    async executeCommand(command) {
        return new Promise(async (resolve) => {
            try {
                console.log(`[RCON] Command: ${command}`);
                
                // Get session and login
                console.log('[TXADMIN] Getting initial session...');
                await this.getInitialSession();
                
                console.log('[TXADMIN] Logging in...');
                const loginSuccess = await this.performLogin();
                
                if (!loginSuccess) {
                    resolve({ success: false, error: 'txAdmin login failed' });
                    return;
                }

                // Connect via Socket.IO and send command
                const result = await this.sendCommandViaSocket(command);
                resolve(result);
                
            } catch (error) {
                console.log('[RCON] Error:', error.message);
                resolve({ success: false, error: error.message });
            }
        });
    }

    getInitialSession() {
        return new Promise((resolve) => {
            const options = {
                hostname: this.config.host,
                port: this.config.txAdminPort,
                path: '/',
                method: 'GET',
                timeout: 10000
            };

            const req = http.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => {
                    const cookies = res.headers['set-cookie'];
                    if (cookies) {
                        this.authCookie = cookies.map(c => c.split(';')[0]).join('; ');
                    }
                    resolve(true);
                });
            });

            req.on('error', (e) => {
                console.log('[TXADMIN] Session error:', e.message);
                resolve(false);
            });
            req.end();
        });
    }

    performLogin() {
        return new Promise((resolve) => {
            const username = process.env.TXADMIN_USERNAME || 'admin';
            const password = process.env.TXADMIN_PASSWORD || '';
            
            const loginData = JSON.stringify({
                username: username,
                password: password
            });

            const options = {
                hostname: this.config.host,
                port: this.config.txAdminPort,
                path: '/auth/password',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(loginData),
                    'Cookie': this.authCookie || ''
                },
                timeout: 10000
            };

            const req = http.request(options, (res) => {
                let data = '';
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => {
                    console.log('[TXADMIN] Login Status:', res.statusCode);
                    
                    // Update cookies
                    const cookies = res.headers['set-cookie'];
                    if (cookies) {
                        this.authCookie = cookies.map(c => c.split(';')[0]).join('; ');
                    }
                    
                    try {
                        const json = JSON.parse(data);
                        if (json.success) {
                            console.log('[TXADMIN] Login successful!');
                            resolve(true);
                        } else {
                            console.log('[TXADMIN] Login failed:', json.error || 'Unknown error');
                            resolve(false);
                        }
                    } catch (e) {
                        resolve(false);
                    }
                });
            });

            req.on('error', (e) => {
                console.log('[TXADMIN] Login error:', e.message);
                resolve(false);
            });
            
            req.write(loginData);
            req.end();
        });
    }

    sendCommandViaSocket(command) {
        return new Promise((resolve) => {
            const socketUrl = `http://${this.config.host}:${this.config.txAdminPort}`;
            console.log(`[TXADMIN] Connecting Socket.IO to ${socketUrl}...`);
            
            // Disconnect existing socket
            if (this.socket) {
                this.socket.disconnect();
            }
            
            // Parse cookies for Socket.IO
            const cookieObj = {};
            if (this.authCookie) {
                this.authCookie.split('; ').forEach(c => {
                    const [key, val] = c.split('=');
                    cookieObj[key] = val;
                });
            }
            
            this.socket = io(socketUrl, {
                extraHeaders: {
                    'Cookie': this.authCookie || ''
                },
                auth: {
                    token: cookieObj['tx:token'] || ''
                },
                transports: ['polling', 'websocket'],
                timeout: 15000,
                reconnection: false
            });

            let output = '';
            let commandSent = false;
            
            const timeout = setTimeout(() => {
                if (this.socket) {
                    this.socket.disconnect();
                }
                if (output.length > 0) {
                    resolve({ success: true, response: output });
                } else {
                    resolve({ success: false, error: 'Timeout - no response' });
                }
            }, 10000);

            this.socket.on('connect', () => {
                console.log('[TXADMIN] Socket.IO connected!');
                
                setTimeout(() => {
                    if (!commandSent) {
                        commandSent = true;
                        console.log(`[TXADMIN] Sending command: ${command}`);
                        this.socket.emit('consoleCommand', command);
                    }
                }, 500);
            });

            // Listen for output
            this.socket.on('consoleData', (data) => {
                if (typeof data === 'string') {
                    output += data;
                } else if (data && data.data) {
                    output += data.data;
                }
            });
            
            // txAdmin v8 format
            this.socket.on('liveConsoleData', (data) => {
                if (typeof data === 'string') {
                    output += data;
                } else if (Array.isArray(data)) {
                    data.forEach(line => {
                        if (typeof line === 'string') {
                            output += line + '\n';
                        } else if (line && line.msg) {
                            output += line.msg + '\n';
                        }
                    });
                }
            });

            this.socket.on('disconnect', () => {
                clearTimeout(timeout);
                console.log(`[TXADMIN] Output (${output.length} chars)`);
                resolve({ success: true, response: output });
            });

            this.socket.on('connect_error', (error) => {
                clearTimeout(timeout);
                console.log('[TXADMIN] Connection error:', error.message);
                resolve({ success: false, error: `Connection failed: ${error.message}` });
            });
            
            // Disconnect after 3 seconds
            setTimeout(() => {
                if (this.socket && this.socket.connected) {
                    this.socket.disconnect();
                }
            }, 3000);
        });
    }
}

module.exports = new RconService();