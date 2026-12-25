# DeepSense: Equipment Tracker
 
A full-stack web application to track underwater equipments, with live updates across browser tabs.
 
## Features
- Add, edit, delete and view equipment records containing data such as Equipment ID, Name, Type, Description and Status.
- Live updates in every open tab using WebSockets.
- Implemented Register, login and logout using JWT Authentication.
 
## Tech Stack
- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** MySQL
 
## Setup

- Created separate folder for Client, Server and Database
# Frontend
- Install React using npm create vite@latest app-name inside Client folder
- Run npm install
- Install necessary libraries for frontend using npm install axios react-router-dom bcryptjs jsonwebtoken socket.io-client
# Backend
- cd Server
- Run npm init -y
- Install necessary dependencies using npm install express cors dotenv socket.io 
# Create a .env file in Server folder:
- Include all these things
``DB_HOST=localhost``
``DB_USER=root``
``DB_PASSWORD=your_password``
``DB_NAME=equipment_db``
``JWT_SECRET=a_long_random_string``
``PORT=a_port_number``

 
### To Execute
- In first terminal inside Server Folder, run command ```node index.js```
- In second terminal inside Client Folder, run command ```npm run dev```
 
- Open `http://localhost:5173`, register an account and log in.

The frontend runs at `htt API runs at `http://localhost:5000`.
 
 

 

 
