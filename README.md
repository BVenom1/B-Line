# B-Line : A simple desktop chat application, for all your chatting needs

Hello, this is a chat application I am creating to practice my frontend development skills and learn FastAPI and PostgreSQL for backend development

# This application is still under progress

I am still in the process of developing it.

Here are the features I have completed:
- Signup & Login
- Password hashing & stateful session management with session tokens
- Requesting other users to add them as a contact (backend)
- Accepting and rejecting contact requests (backend)
- Creating groups (backend)

I have yet to implement the following features:
- Requesting other users to add them as a contact (frontend)
- Accepting and rejecting contact requests (frontend)
- Creating groups (frontend)
- Adding saved contacts to a group
- Blocking a contact
- Sending messages to contacts and groups
- Changing user information (username, email, password, status, etc.)
- Changing nickname of saved contacts
- Sending verification email to newly signed up users.

# If you want to test it out
## Preparation: required only once
**Step 1:** Install PostgreSQL and add link to server (required only once)
- install PostgreSQL and create a database (follow a tutorial on youtube)
- add a `credential.json` with the following structure to the `server` directory. (replace the values in square brackets with appropriate values for your database)
```
{
    "url": "postgresql://[user]:[password]@localhost:5432/[dbname]"
}
```

**Step 2:** Install server dependencies (required only once)
- open the terminal in the root of the application.
- create a python virtual environment: `pip -m venv env`
- activate the virtual environment: Linux/Mac-`env/bin/activate` Windows-`env/Scripts/activate.bat`
- install all the packages in `requirements.txt`: `pip intstall -r requirements.txt`

**Step 3:** Install Rust (required only once)
- Go to Rust's official website, download the appropriate installer for your OS and run it

**Step 4:** Install client dependencies (required only once)
- open the terminal in the root of the application and navigate to the `client` directory: `cd client`
- install the dependencies: `npm install`

## Running the Application:
**Step 1:** Run the server.
- open the terminal in the root of the application and navigate to the `server` directory: `cd server`
- run the server in development mode: `fastapi dev server.py`

This will start up the python server and also create the tables in the database if they don't already exist. If you have a previous version of the application, there may be conflicts with the current version (as I may have changed the database structure in the meantime), so you may have to drop all the tables in your database and run the server, so it creates the tables according to the current requirements. Whatever data you had in the previous version of the tables will be lost. If you don't want to lose that information, then alternatively, you could just make a new database and update the url string in `credentials.json`.

**Step 2:** Run the client application.
- open the terminal in the root of the application and navigate to the `client` directory: `cd client`
- run the client application in development mode: `npm run tauri dev`

This will start the client application inside a desktop window. If you are running this for the first time, it will take some time to compile the rust code, but after that it should start up quickly.