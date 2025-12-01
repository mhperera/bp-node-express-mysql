### Creat mysql database 
```
testdb
```
### Create table "users"
```
CREATE TABLE testdb.users (
	id INT auto_increment NOT NULL,
	name varchar(100) NOT NULL,
	email varchar(100) NOT NULL,
	password TEXT NOT NULL,
	is_active BOOL DEFAULT true NOT NULL,
	CONSTRAINT users_pk PRIMARY KEY (id),
	CONSTRAINT users_unique_email UNIQUE KEY (email)
)
```
### Run application
```
npm i
```
```
npm run dev
```
### Access in browser
```
http://localhost:5000/users
```# bp-node-express-mysql