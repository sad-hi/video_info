const electron  = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const {app, BrowserWindow, ipcMain} = electron;
// const app = electron.app;

app.on('ready', function(){
    // console.log("App is now ready!");
    const mainWindow = new BrowserWindow({});
    mainWindow.loadURL(`file://${__dirname}/index.html`)
});
ipcMain.on('video:submit', (event, path)=>{
    

})