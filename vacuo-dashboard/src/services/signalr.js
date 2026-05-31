import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()

.withUrl("http://localhost:5120/vacuoHub")

.withAutomaticReconnect()

.build();

export default connection;