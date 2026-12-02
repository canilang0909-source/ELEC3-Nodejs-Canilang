# ELEC 3 – Node.js

**Name:** Harold Canilang
**Section:** IV-BSIT-A
**Course:** ELEC 3 – Node.js
**Instructor:** Carl Gustaf Patrik B. Ferrer

This repository contains my outputs for the ELEC 3 – Node.js Self-Paced Learning Assignment.

## Activities

### Set 1

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup, npm, and `package.json` | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular calculator using `require()` and `module.exports` | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File manager using `fs` and `path` | [set1/n3-file-manager](set1/n3-file-manager) |

### Set 2

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP server with routing and 404 page | [set2/n4-server](set2/n4-server) |
| N5 | REST-style API with GET, POST, PUT, DELETE | [set2/n5-api](set2/n5-api) |
| N6 | Logger and JSON middleware, API testing | [set2/n6-middleware](set2/n6-middleware) |

## How to Run

Run `npm install` first inside each activity folder (dependencies are not committed).

| Activity | Commands |
|---|---|
| N1 | `cd set1/n1-setup` → `npm install` → `npm start` |
| N2 | `cd set1/n2-calculator` → `node index.js add 12 8` (or `node index.js average 90 85 80`) |
| N3 | `cd set1/n3-file-manager` → `node index.js create notes.txt "Hello"` (also: `read`, `update`, `delete`, `list`) |
| N4 | `cd set2/n4-server` → `node index.js` → open http://localhost:8000 |
| N5 | `cd set2/n5-api` → `node index.js` → test `http://localhost:8000/api/students` in Postman |
| N6 | `cd set2/n6-middleware` → `node index.js` → test in Postman |

## Screenshots

### N1
![N1 output](set1/n1-setup/screenshots/01.png)

### N2
![N2 output](set1/n2-calculator/screenshots/01.png)

### N3
![N3 output](set1/n3-file-manager/screenshots/01.png)

### N4
![N4 output](set2/n4-server/screenshots/01.png)

### N5
![N5 output](set2/n5-api/screenshots/01.png)

### N6
![N6 output](set2/n6-middleware/screenshots/01.png)
