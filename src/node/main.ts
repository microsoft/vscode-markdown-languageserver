/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { format } from 'node:util';
import { Connection, createConnection } from 'vscode-languageserver/node';
import { startVsCodeServer } from '../server';

// Create a connection for the server.
const connection: Connection = createConnection();

console.log = (...args) => connection.console.log(format(...args));
console.error = (...args) => connection.console.error(format(...args));

process.on('unhandledRejection', (e: any) => {
	connection.console.error(`Unhandled exception ${e}`);
});

startVsCodeServer(connection);
